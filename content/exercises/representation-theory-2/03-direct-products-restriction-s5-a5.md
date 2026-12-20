---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절, Problem 4.34 (d) (pp.57–58) — 문제 'A₅ 에서 한 점을 고정하는 부분군으로의 제한'과 같은 대상(A₅ 와 A₄ 사이의 지표를 잇는다. 출처는 A₄ 의 기약 표현에서 유도한 A₅ 의 표현의 분해를 묻는다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "4.18절 끝, Peter-Weyl 정리 뒤의 문단 (p.68) — 문제 'G × G 가 G 에 양쪽에서 작용할 때'와 같은 대상(G 위의 함수 공간을 G × G 의 표현으로 보면 ⊕ V^* ⊗ V 로 나뉜다)"
  - ref: singh-representation-theory-of-finite-groups
    loc: "14장, Example 14.1 (p.65) — 문제 'D₄ 의 원소가 넷인 부분군'과 같은 발상(이면체군의 2차원 기약 표현을 부분군으로 제한한다. 출처는 순환 부분군으로 제한한다)"
added: 2026-12-20
---

:::exercise[A₅ 에서 한 점을 고정하는 부분군으로의 제한]
$A_5$, 켤레류 $\mathcal{D}_1, \dots, \mathcal{D}_5$는 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 것이고, $\operatorname{Irr}(A_5) = \{u_{A_5}, \theta_4, \theta_5, \eta_1, \eta_2\}$이다. 여기서 $\theta_4 = \chi|_{A_5}$, $\theta_5 = \psi|_{A_5}$로 줄여 쓰고 나머지는 [[character-table-of-a5|A₅ 의 지표표]]의 (3)의 것이다. $H = \{\sigma \in A_5 : \sigma(5) = 5\}$로 둔다.

1. $H$가 $A_5$의 부분군이고 원소가 $12$개임을 보이고, $[A_5 : H]$를 구하라.
2. 다섯 기약 지표 $\theta$마다 $\langle \theta|_H, \theta|_H \rangle_H$를 구하라. 어느 것의 제한이 $H$의 기약 지표인가?
3. [[restriction-of-characters|제한한 지표]]의 (3)의 부등식이 등식이 되는 $\theta$가 없음을, 각 $\theta$가 $H$ 밖에서 $0$이 아닌 값을 갖는 원소를 들어 확인하라.
4. 같은 항목의 (2)를 $H$의 자명한 1차원 표현에 써서 확인하라.
:::

:::solution
1. $\sigma(5) = \tau(5) = 5$이면 $(\sigma\tau)(5) = 5$이고 $\sigma^{-1}(5) = 5$이며 $i \in H$이므로 $H$는 부분군이다([[subgroup|부분군]]). S₅ 와 A₅ 의 켤레류의 (2)에 의해 $A_5 = \mathcal{C}_1 \cup \mathcal{C}_3 \cup \mathcal{C}_4 \cup \mathcal{C}_7$이고, 같은 항목의 (1)에 의해 원소의 모양이 정해져 있다. 길이 $5$인 순환치환은 $5$를 옮기고, $(a\ b)(c\ d)$가 $5$를 고정하는 것은 $\{a, b, c, d\} = \{1, 2, 3, 4\}$일 때여서 $3$개, 길이 $3$인 순환치환이 $5$를 고정하는 것은 세 점을 $\{1, 2, 3, 4\}$에서 고를 때여서 $4 \cdot 2 = 8$개이다. 따라서 $|H| = 1 + 3 + 8 = 12$이다. 같은 항목의 (2)에 의해 $|A_5| = 60$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[A_5 : H] = 5$이다.

2. S₅ 와 A₅ 의 켤레류의 (3)에 의해 $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$이므로 $H$의 원소는 $\mathcal{D}_1$에 $1$개, $\mathcal{D}_2$에 $3$개, $\mathcal{D}_3$에 $8$개 있다. [[restriction-of-characters|제한한 지표]]의 (1)에 의해 $\theta|_H$는 $H$의 표현의 지표이고, 값이 모두 실수이므로 A₅ 의 지표표의 값으로
   $$
   \begin{aligned}
   u_{A_5} &: \tfrac{1}{12}(1 + 3 + 8) = 1, \\
   \theta_4 &: \tfrac{1}{12}(16 + 0 + 8) = 2, \\
   \theta_5 &: \tfrac{1}{12}(25 + 3 + 8) = 3, \\
   \eta_1, \eta_2 &: \tfrac{1}{12}(9 + 3 + 0) = 1
   \end{aligned}
   $$
   이다. [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 $u_{A_5}|_H$, $\eta_1|_H$, $\eta_2|_H$는 $H$의 기약 지표이고 $\theta_4|_H$, $\theta_5|_H$는 아니다. 제한한 지표의 (3)에 의해 $\theta_4|_H$의 계수의 제곱의 합은 $2$이어서 서로 다른 두 기약 지표가 한 번씩, $\theta_5|_H$는 $3$이어서 서로 다른 세 기약 지표가 한 번씩 나온다.

3. 2의 값은 모두 $5$보다 작다. $g = (1\ 5)(2\ 3)$은 $\mathcal{C}_3 = \mathcal{D}_2$의 원소이고 $5$를 옮기므로 $g \in A_5 - H$이다. 지표표에서 $u_{A_5}(g) = 1$, $\theta_5(g) = 1$, $\eta_1(g) = \eta_2(g) = -1$이다. $\theta_4(g) = 0$이지만 $\gamma \in \mathcal{D}_4$는 $5$를 옮기고 $\theta_4(\gamma) = -1$이다. 따라서 다섯 지표 모두 $H$ 밖에서 $0$이 아닌 값을 가지고, 제한한 지표의 (3)의 등호 조건과 맞는다.

4. $u_H$와의 내적은
   $$
   \begin{aligned}
   u_{A_5} &: 1, \\
   \theta_4 &: \tfrac{1}{12}(4 + 0 + 8) = 1, \\
   \theta_5 &: \tfrac{1}{12}(5 + 3 - 8) = 0, \\
   \eta_1, \eta_2 &: \tfrac{1}{12}(3 - 3 + 0) = 0
   \end{aligned}
   $$
   이다. 제한한 지표의 (2)의 왼쪽은 $1 \cdot 1 + 4 \cdot 1 + 5 \cdot 0 + 3 \cdot 0 + 3 \cdot 0 = 5$이고 오른쪽은 $[A_5 : H] \cdot 1 = 5$이다.
:::

:::exercise[직곱의 한 인자로의 제한]
$G_1$, $G_2$가 유한군이고 $e_1$, $e_2$가 각각 그 항등원이다. $\chi_1 \in \operatorname{Irr}(G_1)$, $\chi_2 \in \operatorname{Irr}(G_2)$이고 $\theta = \chi_1 \boxtimes \chi_2$이다. $H = G_1 \times \{e_2\}$로 둔다.

1. $\langle \theta|_H, \theta|_H \rangle_H = \iota(d_{\chi_2}^{\,2})$임을 보이고, [[restriction-of-characters|제한한 지표]]의 (3)에서 $d_{\chi_2}^{\,2} \le |G_2|$를 얻어라.
2. 1의 부등식이 등식이 되는 것은 정확히 $|G_2| = 1$일 때임을 보여라.
:::

:::solution
1. [[irreducible-representations-of-direct-product|직곱의 기약 표현]]의 (2)에 의해 $\theta \in \operatorname{Irr}(G_1 \times G_2)$이다. [[external-direct-product|두 군의 직곱]]의 (4)에 의해 $H$는 $G_1 \times G_2$의 부분군이고 $g$를 $(g, e_2)$로 보내는 함수는 $G_1$에서 $H$로의 전단사이며, 같은 항목의 (3)과 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[G_1 \times G_2 : H] = |G_2|$이다. [[character-of-a-representation|표현의 지표]]의 (1)에 의해 $\theta(g, e_2) = \chi_1(g)\,\chi_2(e_2) = d_{\chi_2}\,\chi_1(g)$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)으로 $H$ 위의 합을 $G_1$ 위의 합으로 옮기면
   $$
   \begin{aligned}
   &\langle \theta|_H, \theta|_H \rangle_H \\
   &\quad = \frac{d_{\chi_2}^{\,2}}{|G_1|} \sum_{g \in G_1} |\chi_1(g)|^2 \\
   &\quad = d_{\chi_2}^{\,2}\, \langle \chi_1, \chi_1 \rangle_{G_1} = d_{\chi_2}^{\,2}
   \end{aligned}
   $$
   이다([[irreducible-characters|기약 지표 전체]]의 (1)). 제한한 지표의 (3)에 의해 이 값은 $[G_1 \times G_2 : H] = |G_2|$ 이하이다.

2. 제한한 지표의 (3)에 의해 등식은 정확히 $\theta$가 $H$ 밖에서 모두 $0$일 때이다. $|G_2| = 1$이면 $H$가 전체이므로 등식이 성립한다(실제로 $\chi_2 = u_{G_2}$, $d_{\chi_2} = 1$이다). 거꾸로 등식이 성립한다고 하자. $g' \ne e_2$이면 $(e_1, g') \notin H$이므로 $0 = \theta(e_1, g') = d_{\chi_1}\,\chi_2(g')$이고 $d_{\chi_1} \ge 1$이므로 $\chi_2(g') = 0$이다. 그러면
   $$
   \langle \chi_2, u_{G_2} \rangle_{G_2} = \frac{\chi_2(e_2)}{|G_2|} = \frac{d_{\chi_2}}{|G_2|}
   $$
   은 $0$이 아니므로 기약 지표 전체의 (1)에 의해 $\chi_2 = u_{G_2}$이고, 이 내적은 $1$이어서 $|G_2| = d_{\chi_2} = 1$이다. 따라서 원소가 둘 이상인 $G_2$에서는 늘 $d_{\chi_2}^{\,2} < |G_2|$이다.
:::

:::exercise[G × G 가 G 에 양쪽에서 작용할 때]
$G$가 유한군이고 $e$가 그 항등원이다. $G \times G$가 $G$에 $(g, h) \cdot x = g x h^{-1}$로 작용한다고 하고, 이 작용의 순열 표현의 지표를 $\pi$라 하자.

1. 이것이 [[group-action|군의 작용]]임을 보이고, $\pi(g, h)$가 $x^{-1}gx = h$인 $x \in G$의 개수임을 보여라.
2. $\chi_1, \chi_2 \in \operatorname{Irr}(G)$이면 $\langle \pi, \chi_1 \boxtimes \chi_2 \rangle_{G \times G} = \langle \overline{\chi_2}, \chi_1 \rangle_G$임을 보여라.
3. $\pi = \sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi} \boxtimes \chi$임을 보이고, 이 등식을 $(e, e)$와 $(g, e)$($g \ne e$)에서 읽어라.
:::

:::solution
1. $(e, e) \cdot x = x$이고 $(g_1, h_1) \cdot ((g_2, h_2) \cdot x) = g_1 g_2 x h_2^{-1} h_1^{-1} = (g_1g_2)\,x\,(h_1h_2)^{-1}$이다. [[external-direct-product|두 군의 직곱]]의 (1)의 곱으로 이것은 $((g_1, h_1)(g_2, h_2)) \cdot x$이다. [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\pi(g, h)$는 $gxh^{-1} = x$인 $x$의 개수이고, $gxh^{-1} = x$는 $x^{-1}gx = h$와 같다.

2. $x$, $g$, $h$에서 $x^{-1}gx = h$이면 $1$, 아니면 $0$인 값을 $\delta_x(g, h)$로 쓰면 1에 의해 $\pi(g, h) = \sum_{x \in G} \delta_x(g, h)$이다. [[class-function|류함수와 그 내적]]의 내적의 정의를 군 $G \times G$에 쓰고 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)로 합의 순서를 바꾸면, $|G \times G| = |G|^2$이므로
   $$
   \begin{aligned}
   &|G|^2 \langle \pi, \chi_1 \boxtimes \chi_2 \rangle \\
   &\quad = \sum_{x} \sum_{g} \sum_{h} \delta_x(g, h)\, \overline{\chi_1(g)}\,\overline{\chi_2(h)} \\
   &\quad = \sum_{x} \sum_{g} \overline{\chi_1(g)}\,\overline{\chi_2(x^{-1}gx)}
   \end{aligned}
   $$
   이다(같은 항목의 (4)의 (iv): $h$에 대한 합은 $h = x^{-1}gx$인 항만 남는다). [[character-of-a-representation|표현의 지표]]의 (2)에 의해 $\chi_2(x^{-1}gx) = \chi_2(g)$이므로 안쪽 합은 $x$와 무관하고, 같은 항목의 (4)의 (iii)으로
   $$
   \begin{aligned}
   &\langle \pi, \chi_1 \boxtimes \chi_2 \rangle \\
   &\quad = \frac{1}{|G|} \sum_{g} \overline{\chi_2(g)}\,\overline{\chi_1(g)} \\
   &\quad = \langle \overline{\chi_2}, \chi_1 \rangle_G
   \end{aligned}
   $$
   이다.

3. [[dual-representation|쌍대 표현]]의 (2), (4)에 의해 $\overline{\chi_2} \in \operatorname{Irr}(G)$이므로 [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 2의 값은 $\chi_1 = \overline{\chi_2}$이면 $1$, 아니면 $0$이다. 기약 지표 전체의 (5)를 $G \times G$에 쓰고, 직곱의 기약 표현의 (3)의 전단사와 아벨군 값의 유한집합 위의 합의 (3), (9)로 $\operatorname{Irr}(G \times G)$ 위의 합을 $\operatorname{Irr}(G) \times \operatorname{Irr}(G)$ 위의 반복 합으로 옮기면
   $$
   \begin{aligned}
   \pi &= \sum_{\chi_2} \sum_{\chi_1} \langle \pi, \chi_1 \boxtimes \chi_2 \rangle\, \chi_1 \boxtimes \chi_2 \\
   &= \sum_{\chi_2} \overline{\chi_2} \boxtimes \chi_2
   \end{aligned}
   $$
   이다(안쪽 합은 $\chi_1 = \overline{\chi_2}$인 항만 남는다).

   $(e, e)$에서 $\pi(e, e) = |G|$이고 오른쪽은 $\sum_\chi \overline{\chi(e)}\,\chi(e) = \sum_\chi d_\chi^{\,2}$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)와 같은 등식이다. $g \ne e$이면 $x^{-1}gx = e$인 $x$가 없으므로 $\pi(g, e) = 0$이고 $\sum_{\chi} \overline{\chi(g)}\, d_\chi = 0$이다. 이것은 정칙 표현의 분해의 (2)의 마지막 등식의 켤레이다. $|G| = 1$이면 둘째 경우는 없다.
:::

:::exercise[D₄ 의 원소가 넷인 부분군]
$D_4$, $r$, $s$는 [[dihedral-group|이면체군]]의 것이고 $\psi_1$은 [[character-table-of-dihedral-groups|이면체군의 지표표]]의 2차원 기약 지표이다. $H = \{e, r^2, s, r^2s\}$로 둔다.

1. $H$가 $D_4$의 부분군이고 $[D_4 : H] = 2$임을 보여라.
2. $C_{D_4}(s) = H$임을 보이고, [[conjugacy-classes-in-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군의 켤레류]]의 (4)로 $\operatorname{cl}_{D_4}(s)$가 $H$에서 어떻게 갈라지는지 말하라.
3. $\psi_1|_H$를 $H$의 두 1차원 지표의 합으로 쓰고, 두 조각이 $r$의 켤레로 서로 옮겨지는 것을 확인하라.
:::

:::solution
1. 이면체군의 (5)에 의해 $\operatorname{ord}(r) = 4$, $s^2 = e$, $sr^2 = r^{-2}s = r^2s$이다. 그래서 $s$와 $r^2$는 교환되고 둘 다 제곱이 $e$이므로, $a, b \in \{0, 1\}$에 대한 $(r^2)^a s^b$의 곱은 $(r^2)^{a+a'} s^{b+b'}$이고 지수는 $2$로 나눈 나머지만 중요하다. 따라서 $H$는 곱과 역원에 닫혀 있고 부분군이다([[subgroup|부분군]]). 이면체군의 (4)에서 $|D_4| = 8$이고 $|H| = 4$이므로 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[D_4 : H] = 2$이다.

2. 이면체군의 (3), (5)에 의해 $r^k s = s r^k$는 $r^k s = r^{-k} s$, 곧 $r^{2k} = e$와 같고, 이것은 $k$가 짝수일 때이다. $(r^k s)s = r^k$와 $s(r^k s) = r^{-k}$가 같은 것도 $k$가 짝수일 때이다. 따라서 $C_{D_4}(s) = \{e, r^2, s, r^2s\} = H$이다. $y = r \notin H$로 두면 $rsr^{-1} = r \cdot r s = r^2s$이므로(이면체군의 (5)의 $sr^{-1} = rs$) 왼쪽 잉여류가 둘인 부분군의 켤레류의 (4)에 의해
   $$
   \operatorname{cl}_{D_4}(s) = \{s\} \cup \{r^2s\}
   $$
   이고 $H$에서 원소가 하나인 두 켤레류로 갈라진다. 이것은 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (3)의 $\operatorname{cl}(s) = \{s, r^2s\}$와 맞는다.

3. 이면체군의 지표표의 (6)의 $n = 2q$인 표에 $q = 2$를 넣으면 $\psi_1(e) = 2$, $\psi_1(r^2) = -2$이고, (1)에 의해 반사에서 $\psi_1$은 $0$이므로 $\psi_1|_H$는 $e$, $r^2$, $s$, $r^2s$에서 $2$, $-2$, $0$, $0$이다. 1의 곱셈 규칙에 의해 $\alpha, \beta \in \{1, -1\}$마다 $(r^2)^a s^b$를 $\alpha^a\beta^b$로 보내는 함수는 준동형이어서 $H$의 1차원 지표이고, [[linear-characters|1차원 지표]]의 (3)에 의해 $\operatorname{Irr}(H)$의 원소이다. $\lambda_\pm$를 $r^2$에서 $-1$, $s$에서 $\pm 1$인 것으로 두면
   $$
   \begin{aligned}
   \lambda_+ &: 1,\ -1,\ 1,\ -1, \\
   \lambda_- &: 1,\ -1,\ -1,\ 1
   \end{aligned}
   $$
   이고 $\psi_1|_H = \lambda_+ + \lambda_-$이다. 실제로 이면체군의 지표표의 (3)에 의해 $\psi_1 \in \operatorname{Irr}(D_4)$이므로 $\sum_{g \in D_4} |\psi_1(g)|^2 = 8 \langle \psi_1, \psi_1 \rangle = 8$인데 $H$ 위의 항만으로 $4 + 4 = 8$이어서, $\psi_1$은 $D_4 - H = \{r, r^3, rs, r^3s\}$에서 모두 $0$이다. 곧 [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]의 (3), (4)대로 갈라지는 경우이다. $x = r$로 두면 $r^{-1}sr = r^2s$이므로 $\lambda_+(r^{-1}sr) = \lambda_+(r^2s) = -1 = \lambda_-(s)$이고, $r^2$와 $e$는 $r$와 교환되므로 같은 항목의 (4)의 (ii)의 $\lambda_-(h) = \lambda_+(x^{-1}hx)$가 네 원소에서 모두 성립한다.
:::

:::exercise[외부 텐서곱이 아닌 직곱의 표현]
$G = \mathbb{Z}_2$이고 $\lambda_0, \lambda_1$은 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 $\operatorname{Irr}(\mathbb{Z}_2)$의 두 원소이다($\lambda_1([1]) = -1$). $G \times G$의 함수 $f = \lambda_0 \boxtimes \lambda_0 + \lambda_1 \boxtimes \lambda_1$을 생각한다.

1. $f$가 $G \times G$의 어떤 표현의 지표임을 보이고, 네 원소에서 $f$의 값을 구하라.
2. $G$의 어떤 표현 $(V, \rho)$, $(V', \rho')$에 대해서도 외부 텐서곱 $(V \otimes V', \rho \boxtimes \rho')$의 지표는 $f$가 아님을 보여라. [[irreducible-representations-of-direct-product|직곱의 기약 표현]]의 (3)과 어떻게 어긋나지 않는지 말하라.
:::

:::solution
1. [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 (2)에 의해 $\lambda_k \boxtimes \lambda_k$는 1차원 표현의 외부 텐서곱의 지표이고, [[character-of-a-representation|표현의 지표]]의 (4)의 (ii)에 의해 두 표현의 직합의 지표가 $f$이다. 값은 $([0], [0])$, $([1], [0])$, $([0], [1])$, $([1], [1])$에서
   $$
   \begin{aligned}
   \lambda_0 \boxtimes \lambda_0 &: 1,\ 1,\ 1,\ 1, \\
   \lambda_1 \boxtimes \lambda_1 &: 1,\ -1,\ -1,\ 1, \\
   f &: 2,\ 0,\ 0,\ 2
   \end{aligned}
   $$
   이다.

2. 어떤 $V$, $V'$에서 $\chi_V \boxtimes \chi_{V'} = f$라 하자(외부 텐서곱의 (2)). $([0], [0])$에서 $\chi_V([0])\,\chi_{V'}([0]) = 2$이고 표현의 지표의 (1)에 의해 이것은 $\dim V \cdot \dim V'$이므로 두 차원은 $1$과 $2$이다. $\dim V = 1$이면 $\chi_V$는 1차원 지표이므로 [[linear-characters|1차원 지표]]의 (4)에 의해 $|\chi_V([1])| = 1$이고
   $$
   \begin{aligned}
   f([1], [0]) &= \chi_V([1])\,\chi_{V'}([0]) \\
   &= 2\,\chi_V([1]) \ne 0
   \end{aligned}
   $$
   이 되어 $f([1], [0]) = 0$과 어긋난다. $\dim V' = 1$이면 같은 이유로 $f([0], [1]) = 2\,\chi_{V'}([1]) \ne 0$이 되어 어긋난다.

   직곱의 기약 표현의 (3)은 **기약** 표현이 외부 텐서곱과 동형이라는 것이다. $f$는 서로 다른 두 기약 지표의 합이므로 [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle f, f \rangle = 2$이고, 기약 표현의 지표가 아니다. 그래서 (3)과 어긋나지 않는다. 표현이 외부 텐서곱이 되려면 기약이라는 조건이 필요하다.
:::
