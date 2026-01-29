-- User Roles table (separate from profiles per security best practice)
CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function to check roles (prevents RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Check if user has any of the specified roles
CREATE OR REPLACE FUNCTION public.has_any_role(_user_id UUID, _roles app_role[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = ANY(_roles)
  )
$$;

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE lenders ENABLE ROW LEVEL SECURITY;
ALTER TABLE lender_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_lender_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE commission_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE commission_payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE context_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_roles
CREATE POLICY "Users can view own roles" ON user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage roles" ON user_roles FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON profiles FOR SELECT USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for reference data (services, categories, product_templates, lenders, lender_products)
CREATE POLICY "Authenticated can view services" ON services FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage services" ON services FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view categories" ON categories FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage categories" ON categories FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view product_templates" ON product_templates FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage product_templates" ON product_templates FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view lenders" ON lenders FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage lenders" ON lenders FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view lender_products" ON lender_products FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage lender_products" ON lender_products FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for agents
CREATE POLICY "Agents can view own record" ON agents FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Staff can view all agents" ON agents FOR SELECT USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Staff can manage agents" ON agents FOR ALL USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops']::app_role[]));

-- RLS Policies for agent_lender_products
CREATE POLICY "Agents can view own mappings" ON agent_lender_products FOR SELECT 
  USING (agent_id IN (SELECT id FROM agents WHERE user_id = auth.uid()));
CREATE POLICY "Staff can view all mappings" ON agent_lender_products FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Staff can manage mappings" ON agent_lender_products FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops']::app_role[]));

-- RLS Policies for applications
CREATE POLICY "Agents can view own applications" ON applications FOR SELECT 
  USING (agent_id IN (SELECT id FROM agents WHERE user_id = auth.uid()));
CREATE POLICY "Staff can view all applications" ON applications FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Staff can manage applications" ON applications FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops']::app_role[]));
CREATE POLICY "Agents can create applications" ON applications FOR INSERT 
  WITH CHECK (agent_id IN (SELECT id FROM agents WHERE user_id = auth.uid()));

-- RLS Policies for application_documents
CREATE POLICY "View documents for accessible applications" ON application_documents FOR SELECT 
  USING (application_id IN (SELECT id FROM applications));
CREATE POLICY "Staff can manage documents" ON application_documents FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops']::app_role[]));

-- RLS Policies for application_activities
CREATE POLICY "View activities for accessible applications" ON application_activities FOR SELECT 
  USING (application_id IN (SELECT id FROM applications));
CREATE POLICY "Staff can create activities" ON application_activities FOR INSERT 
  WITH CHECK (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));

-- RLS Policies for commission_rules
CREATE POLICY "Authenticated can view commission_rules" ON commission_rules FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage commission_rules" ON commission_rules FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for commission_payouts
CREATE POLICY "Agents can view own payouts" ON commission_payouts FOR SELECT 
  USING (agent_id IN (SELECT id FROM agents WHERE user_id = auth.uid()));
CREATE POLICY "Staff can view all payouts" ON commission_payouts FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Admins can manage payouts" ON commission_payouts FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for RBAC tables
CREATE POLICY "Authenticated can view roles" ON roles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage roles" ON roles FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view role_permissions" ON role_permissions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage role_permissions" ON role_permissions FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Authenticated can view context_permissions" ON context_permissions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admins can manage context_permissions" ON context_permissions FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for teams
CREATE POLICY "Team members can view own team" ON teams FOR SELECT 
  USING (id IN (SELECT team_id FROM team_members WHERE user_id = auth.uid()));
CREATE POLICY "Staff can view all teams" ON teams FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Admins can manage teams" ON teams FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

CREATE POLICY "Users can view own team membership" ON team_members FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Staff can view all team_members" ON team_members FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager']::app_role[]));
CREATE POLICY "Admins can manage team_members" ON team_members FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin']::app_role[]));

-- RLS Policies for customers
CREATE POLICY "Staff can view customers" ON customers FOR SELECT 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops', 'manager', 'agent']::app_role[]));
CREATE POLICY "Staff can manage customers" ON customers FOR ALL 
  USING (public.has_any_role(auth.uid(), ARRAY['super_admin', 'admin', 'ops']::app_role[]));
CREATE POLICY "Agents can create customers" ON customers FOR INSERT 
  WITH CHECK (public.has_role(auth.uid(), 'agent'));

-- Trigger for auto-creating profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger for updated_at on applications
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_applications_updated_at
  BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();