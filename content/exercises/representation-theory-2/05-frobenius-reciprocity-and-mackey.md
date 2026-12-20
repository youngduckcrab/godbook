---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples, 1번 (p.57) — 문제 '이면체군의 반사 하나가 만드는 부분군에서 자명한 지표 유도하기'와 같은 종류(상호법칙으로 원소가 둘인 부분군에서 유도한 표현을 분해하기). 출처는 S₃ ⊇ ℤ₂ 의 경우이고, 이 문제는 모든 Dₙ 에서 한다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, Exercise 18.11 (p.86) — 문제 'S₅ 에서 한 점을 고정하는 부분군의 지표 유도하기'와 같은 설정(Sₙ 을 마지막 기호를 고정하는 Sₙ₊₁ 의 부분군으로 보고 유도하기). 출처는 순열 표현을 유도하고, 이 문제는 그 부분군의 다른 기약 지표를 유도한다"
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples, 3번 (p.57) — 문제 'S₅ 에서 한 점을 고정하는 부분군의 지표 유도하기'와 같은 종류(한 점을 고정하는 부분군 S₃ ⊆ S₄ 의 기약 표현을 유도해 분해하기)"
added: 2026-12-20
---

:::exercise[이면체군의 반사 하나가 만드는 부분군에서 자명한 지표 유도하기]
$n \ge 3$이고 $D_n$, $r$, $s$는 [[dihedral-group|이면체군]]의 것, $\varepsilon$, $\delta$, $\psi_j$는 [[character-table-of-dihedral-groups|이면체군의 지표표]]의 것이다. $H = \{e, s\}$로 둔다.

1. $D_n$의 모든 기약 지표 $\varphi$에서 $\langle \operatorname{Ind}_H^{D_n} u_H, \varphi \rangle_{D_n} = \frac{1}{2}(\varphi(e) + \varphi(s))$임을 보여라.
2. $n = 2q + 1$일 때와 $n = 2q$일 때 $\operatorname{Ind}_H^{D_n} u_H$를 기약 지표의 합으로 나타내고, 차원의 셈으로 확인하라.
:::

:::solution
1. 이면체군의 (5)에 의해 $s^2 = e$이므로 $H = \langle s \rangle$이고 [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 부분군이다. 기약 지표 $\varphi$는 류함수이므로([[irreducible-characters|기약 지표 전체]]의 (1)) [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (2)에 의해
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^{D_n} u_H, \varphi \rangle_{D_n} \\
   &\quad = \langle u_H, \varphi|_H \rangle_H \\
   &\quad = \tfrac{1}{2}\bigl(\overline{\varphi(e)} + \overline{\varphi(s)}\bigr)
   \end{aligned}
   $$
   이다. 이면체군의 지표표의 (6)에서 $D_n$의 기약 지표의 값은 모두 실수이므로($\psi_j$는 (1)) 켤레를 떼어도 된다.

2. 이면체군의 지표표의 (6)에서 $s = r^0 s$이므로 $\varepsilon(s) = -1$, $\psi_j(s) = 0$이고, $n$이 짝수이면 $\delta(s) = 1$, $\varepsilon\delta(s) = -1$이다. 1의 내적은 $u_{D_n}$에서 $1$, $\varepsilon$에서 $0$, $\psi_j$에서 $\frac{2 + 0}{2} = 1$, $\delta$에서 $1$, $\varepsilon\delta$에서 $0$이다. 유도 표현의 지표인 $\operatorname{Ind}_H^{D_n} u_H$([[character-of-induced-representation|유도 표현의 지표]]의 (5))를 기약 지표 전체의 (5)로 전개하고 이면체군의 지표표의 (5)의 목록을 쓰면
   - $n = 2q + 1$이면 $\operatorname{Ind}_H^{D_n} u_H = u_{D_n} + \sum_{j=1}^{q} \psi_j$,
   - $n = 2q$이면 $\operatorname{Ind}_H^{D_n} u_H = u_{D_n} + \delta + \sum_{j=1}^{q-1} \psi_j$

   이다. [[frobenius-reciprocity-consequences|상호법칙의 따름정리]]의 (2)에 의해 $\sum m_\chi d_\chi = [D_n : H] = n$이어야 하고, 실제로 $1 + 2q = n$, $1 + 1 + 2(q - 1) = 2q = n$이다. $n = 4$이면 $u_{D_4} + \delta + \psi_1$로, 4단원 연습문제의 첫 문제에서 값을 직접 계산한 결과와 같다.
:::

:::exercise[자명한 지표를 유도한 표현이 기약일 조건]
$G$는 유한군이고 $H$는 그 부분군이다.

1. $\langle \operatorname{Ind}_H^G u_H, u_G \rangle_G = 1$임을 보여라.
2. $(\mathbb{C}^1, \sigma)$가 $H$의 자명한 표현이면, 유도 표현 $(\operatorname{Ind}_H^G \mathbb{C}^1, \widetilde{\sigma})$가 기약 표현인 것은 정확히 $H = G$일 때임을 보여라.
:::

:::solution
1. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (2)에 의해 $\langle \operatorname{Ind}_H^G u_H, u_G \rangle_G = \langle u_H, u_G|_H \rangle_H = \langle u_H, u_H \rangle_H = \frac{1}{|H|} \sum_{h \in H} 1 = 1$이다($u_G|_H = u_H$).

2. 자명한 표현 $(\mathbb{C}^1, \sigma)$의 지표는 $u_H$이고([[character-of-a-representation|표현의 지표]]의 (5)의 (ii)), [[character-of-induced-representation|유도 표현의 지표]]의 (5)에 의해 유도 표현의 지표는 $F = \operatorname{Ind}_H^G u_H$이다.

   유도 표현이 기약이라 하자. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $F \in \operatorname{Irr}(G)$이고, 그 (1)에 의해 $u_G \in \operatorname{Irr}(G)$이며 서로 다른 두 기약 지표의 내적은 $0$이다. 1에 의해 $\langle F, u_G \rangle_G = 1 \ne 0$이므로 $F = u_G$이다. 유도 표현의 지표의 (4)의 (i)에 의해 $F(e) = [G : H]$이고 $u_G(e) = 1$이므로 $[G : H] = 1$이며, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H| = |G|$, 곧 $H = G$이다.

   거꾸로 $H = G$이면 [[induced-representation-examples|유도 표현의 예]]의 (1)에 의해 유도 표현은 $(\mathbb{C}^1, \sigma)$와 동형이고, 이것은 $1$차원이므로 [[irreducible-representation|기약 표현]]의 (1)과 (2)에 의해 기약 표현이다.
:::

:::exercise[중심의 원소가 부분군 밖에 있을 때]
$G$는 유한군이고 $H$는 그 부분군이며 $(W, \sigma)$는 $W \ne \{0_W\}$인 $H$의 표현이다. $x \in Z(G)$이고 $x \notin H$라 하자.

1. $K_x = H$이고 ${}^{x}\theta = \theta$임을 보여라. 여기서 $\theta = \chi_W$이다.
2. 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$는 기약 표현이 아님을 보여라.
3. $n = 2q$($q \ge 2$)이면 $D_n$의 부분군 $\{e, s\}$의 어떤 영공간이 아닌 표현을 유도해도 기약 표현이 나오지 않음을 보여라.
:::

:::solution
1. $x \in Z(G)$이므로([[subgroup-examples|부분군의 예와 교집합]]의 (5)) 모든 $h \in H$에서 $xhx^{-1} = h$이다. 따라서 $xHx^{-1} = H$이고 $K_x = H \cap xHx^{-1} = H$이다([[conjugate-representation-of-a-subgroup|켤레로 옮긴 표현]]). 같은 까닭으로 $x^{-1}kx = k$이므로 모든 $k \in K_x = H$에서 ${}^{x}\theta(k) = \theta(x^{-1}kx) = \theta(k)$이다.

2. 1에 의해 $\langle \theta|_{K_x}, {}^{x}\theta \rangle_{K_x} = \langle \theta, \theta \rangle_H$이다. $W \ne \{0_W\}$이므로 [[irreducibility-criterion|지표로 하는 기약 판정]]의 (1), (2)에 의해 $\langle \theta, \theta \rangle_H = \iota(N)$이고 $N \ne 0$이다. 따라서 $x \in G - H$에서 [[mackey-irreducibility-criterion|맥키의 기약 판정]]의 (3)의 (ii)가 성립하지 않으므로 유도 표현은 기약 표현이 아니다.

3. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)에 의해 $r^q \in Z(D_n)$이다. $r^q$는 회전이고 [[dihedral-group|이면체군]]의 (5)에 의해 $\operatorname{ord}(r) = n > q$이므로 $r^q \ne e$이며, (3)에 의해 회전은 반사 $s$와 다르다. 곧 $r^q \notin \{e, s\}$이므로 2를 쓰면 된다. 첫 문제에서 $\operatorname{Ind}_H^{D_n} u_H$가 $2 + (q - 1) \ge 2$개의 기약 지표의 합으로 나온 것과 맞는다.
:::

:::exercise[S₅ 에서 한 점을 고정하는 부분군의 지표 유도하기]
$X = \{1, \dots, 5\}$, $S_5$, $\mathcal{C}_1, \dots, \mathcal{C}_7$은 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 것이고, $\chi$, $\eta$, $\psi$는 [[character-table-of-s5|S₅ 의 지표표]]의 것이다. $H = \{\sigma \in S_5 : \sigma(5) = 5\}$로 두고, 이 문제에서 $\kappa = \chi|_H - u_H$, $\theta = \psi|_H - \kappa$로 쓴다.

1. $H$의 원소가 $\mathcal{C}_1, \dots, \mathcal{C}_5$에 각각 $1, 6, 3, 8, 6$개 있고 $\mathcal{C}_6$, $\mathcal{C}_7$에는 없음을 보여라.
2. $\kappa \in \operatorname{Irr}(H)$임을 보여라.
3. $\theta \in \operatorname{Irr}(H)$임을 보이고 $\theta$의 값을 구하라.
4. $\operatorname{Ind}_H^{S_5}\theta = \psi + \operatorname{sgn}\psi$임을 보여라.
:::

:::solution
1. [[subgroup-examples|부분군의 예와 교집합]]의 (6)에 의해 $H$는 $S_5$의 부분군이다. S₅ 와 A₅ 의 켤레류의 (1)에 의해 $\mathcal{C}_6$, $\mathcal{C}_7$의 원소는 $(a\ b\ c)(d\ e)$나 길이 $5$인 순환치환이므로 $X$의 다섯 원소를 모두 옮기고, $H$에 들지 않는다. $\mathcal{C}_2, \dots, \mathcal{C}_5$의 원소 가운데 $5$를 고정하는 것은 $\{1, 2, 3, 4\}$ 안에서 만드는 호환 $\binom{4}{2} = 6$개, $(a\ b)(c\ d)$ 꼴 $3$개, 길이 $3$인 순환치환 $4 \cdot 2 = 8$개, 길이 $4$인 순환치환 $3! = 6$개이다. 따라서 $|H| = 1 + 6 + 3 + 8 + 6 = 24$이다.

   아래에서 $H$ 위의 함수 $f$의 $\mathcal{C}_k$에서의 값은 $f$가 $H \cap \mathcal{C}_k$에서 갖는 값을 뜻한다. 이 문제의 함수는 모두 $S_5$의 류함수의 제한과 그 차이이므로 $H \cap \mathcal{C}_k$ 위에서 상수이고, $H$의 켤레는 $S_5$의 켤레이므로 $H$ 위의 류함수이다. 값은 모두 실수이므로 [[class-function|류함수와 그 내적]]의 내적은
   $$
   \langle f, f' \rangle_H = \tfrac{1}{24}\sum_{k=1}^{5} c_k\, f(\mathcal{C}_k) f'(\mathcal{C}_k)
   $$
   이다. 여기서 $(c_1, \dots, c_5) = (1, 6, 3, 8, 6)$이다.

2. S₅ 의 지표표의 (3)에서 $\chi$의 $\mathcal{C}_1, \dots, \mathcal{C}_5$의 값은 $4, 2, 0, 1, 0$이다. 1의 식으로
   $$
   \begin{aligned}
   &\langle \chi|_H, \chi|_H \rangle_H \\
   &\quad = \tfrac{1}{24}(16 + 24 + 0 + 8 + 0) \\
   &\quad = 2, \\
   &\langle \chi|_H, u_H \rangle_H \\
   &\quad = \tfrac{1}{24}(4 + 12 + 0 + 8 + 0) \\
   &\quad = 1
   \end{aligned}
   $$
   이다. [[restriction-of-characters|제한한 지표]]의 (1), (3)에 의해 $\chi|_H = \sum_{\varphi} \iota(m_\varphi)\varphi$ ($\varphi \in \operatorname{Irr}(H)$)이고 $\sum m_\varphi^2 = 2$이므로, 정확히 두 기약 지표에서 $m_\varphi = 1$이고 나머지에서 $0$이다. $u_H \in \operatorname{Irr}(H)$이고 $m_{u_H} = 1$이므로 다른 하나를 $\varphi_1$이라 하면 $\chi|_H = u_H + \varphi_1$, 곧 $\kappa = \varphi_1 \in \operatorname{Irr}(H)$이다. $\kappa$의 값은 $3, 1, -1, 0, -1$이다.

3. $\psi$의 $\mathcal{C}_1, \dots, \mathcal{C}_5$의 값은 $5, 1, 1, -1, -1$이므로
   $$
   \begin{aligned}
   &\langle \psi|_H, \psi|_H \rangle_H \\
   &\quad = \tfrac{1}{24}(25 + 6 + 3 + 8 + 6) \\
   &\quad = 2, \\
   &\langle \psi|_H, \kappa \rangle_H \\
   &\quad = \tfrac{1}{24}(15 + 6 - 3 + 0 + 6) \\
   &\quad = 1
   \end{aligned}
   $$
   이다. 2와 같은 논법으로 $\psi|_H = \kappa + \varphi_2$인 $\varphi_2 \in \operatorname{Irr}(H)$가 있고 $\theta = \varphi_2 \in \operatorname{Irr}(H)$이다. $\theta$의 값은 $5 - 3, 1 - 1, 1 + 1, -1 - 0, -1 + 1$, 곧 $2, 0, 2, -1, 0$이다.

4. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (2)에 의해 $\varphi \in \operatorname{Irr}(S_5)$이면 $\langle \operatorname{Ind}_H^{S_5}\theta, \varphi \rangle_{S_5} = \langle \theta, \varphi|_H \rangle_H$이고, $\theta$는 $\mathcal{C}_1$, $\mathcal{C}_3$, $\mathcal{C}_4$에서만 $0$이 아니므로 이것은 $\frac{1}{24}(2\varphi(\mathcal{C}_1) + 6\varphi(\mathcal{C}_3) - 8\varphi(\mathcal{C}_4))$이다. S₅ 의 지표표의 (3)으로 계산하면 이 값은 $u_{S_5}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\eta$에서 $0$이고 $\psi$, $\operatorname{sgn}\psi$에서 $1$이다(예: $\psi$에서 $\frac{1}{24}(10 + 6 + 8) = 1$, $\eta$에서 $\frac{1}{24}(12 - 12 - 0) = 0$). $\theta \in \operatorname{Irr}(H)$이므로 $\theta$를 지표로 갖는 표현이 있고, [[character-of-induced-representation|유도 표현의 지표]]의 (5)와 [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 $\operatorname{Ind}_H^{S_5}\theta = \psi + \operatorname{sgn}\psi$이다. 차원은 $[S_5 : H] \cdot 2 = 5 \cdot 2 = 10 = 5 + 5$로 맞는다.
:::

:::exercise[S₄ 의 원소 여덟 개인 부분군의 1차원 지표 유도하기]
$S_4$, $i$, $T$, $D$, $C$, $F$, $\chi$, $\xi$, $\Pi$, $P_1$, $P_2$, $P_3$은 [[character-table-of-s4|S₄ 의 지표표]]의 것이고 $V = \{i\} \cup D$는 [[alternating-group|교대군]]의 (6)의 것이다. $S_4$는 그 (2)의 작용으로 $\Pi$에 작용한다. $c = (1\ 2\ 3\ 4)$, $t = (1\ 3)$이라 하고 $H$를 $P_2$의 안정자로 둔다.

1. $|H| = 8$이고 $H$는 여덟 원소 $i$, $c$, $c^2$, $c^3$, $t$, $(2\ 4)$, $(1\ 2)(3\ 4)$, $(1\ 4)(2\ 3)$으로 이루어지며 $c^2 = (1\ 3)(2\ 4)$임을 보여라.
2. $x \in S_4 - H$이면 $K_x = V$임을 보여라.
3. $\lambda$가 $H$의 1차원 지표이고 $\nu = \lambda((1\ 2)(3\ 4))$라 하자. $\nu = \pm 1$이고, $\operatorname{Ind}_H^{S_4}\lambda$가 기약인 것은 정확히 $\nu = -1$일 때임을 보여라.
4. $\operatorname{sgn}|_H$, $\varepsilon_{\langle c \rangle}$, 그리고 둘의 곱 $\mu = \operatorname{sgn}|_H \cdot \varepsilon_{\langle c \rangle}$ 각각에 3을 쓰고, 기약인 경우 유도한 지표가 $S_4$의 어느 기약 지표인지 구하라. $\varepsilon_{\langle c \rangle}$는 [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]의 것이다.
:::

:::solution
1. [[stabilizer-and-fixed-points|안정자와 고정점]]의 (1)에 의해 $H$는 부분군이다. $(2\ 3) \cdot P_2 = \{\{1, 2\}, \{3, 4\}\} = P_1$이고 $(3\ 4) \cdot P_2 = \{\{1, 4\}, \{2, 3\}\} = P_3$이므로 $P_2$의 궤도는 $\Pi$이고, [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (2)에 의해 $[S_4 : H] = 3$, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H| = 8$이다.

   $c$는 $\{1, 3\}$을 $\{2, 4\}$로, $\{2, 4\}$를 $\{3, 1\}$로 보내고 $t$는 두 집합을 각각 고정하므로 $c, t \in H$이다. 오른쪽 것을 먼저 적용하는 합성으로 계산하면 $c^2 = (1\ 3)(2\ 4)$, $c^3 = (1\ 4\ 3\ 2)$, $c^2 t = (2\ 4)$, $tc = (1\ 2)(3\ 4)$, $ct = (1\ 4)(2\ 3)$이고, 부분군이므로 이것들도 $H$에 든다. 적은 여덟 원소는 서로 다르므로 $H$와 같다.

2. 안정자와 고정점의 (3)에 의해 $xHx^{-1}$은 $x \cdot P_2$의 안정자이다. $x \notin H$이면 $x \cdot P_2 \ne P_2$이므로 $x \cdot P_2$는 $P_1$이나 $P_3$이다. S₄ 의 지표표의 (2)에 의해 $V = \operatorname{Ker}\theta$의 원소는 $\Pi$의 모든 원소를 고정하므로 $V \subseteq K_x$이다. $H - V = \{c, c^3, t, (2\ 4)\}$의 원소는 $\{1, 2\}$를 각각 $\{2, 3\}$, $\{4, 1\}$, $\{3, 2\}$, $\{1, 4\}$로 보내 $P_1$을 고정하지 않고, $\{1, 4\}$를 각각 $\{2, 1\}$, $\{4, 3\}$, $\{3, 4\}$, $\{1, 2\}$로 보내 $P_3$을 고정하지 않는다. 따라서 $K_x = H \cap xHx^{-1} = V$이다.

3. $((1\ 2)(3\ 4))^2 = i$이므로 $\nu^2 = \lambda(i) = 1$이고 $\nu = \pm 1$이다([[linear-characters|1차원 지표]]의 (1)). $tct^{-1} = c^3 = c^{-1}$이므로 $\lambda(c) = \lambda(c)^{-1}$, 곧 $\lambda(c^2) = \lambda(c)^2 = 1$이다. 교대군의 (6)에 의해 $(1\ 4)(2\ 3) = c^2 \cdot (1\ 2)(3\ 4)$이므로 $\lambda((1\ 4)(2\ 3)) = \nu$이다. 곧 $\lambda$는 $V$의 원소 $i$, $c^2$, $(1\ 2)(3\ 4)$, $(1\ 4)(2\ 3)$에서 $1, 1, \nu, \nu$이다.

   $x \notin H$라 하자. $c^2$의 중심화 부분군 $C_{S_4}(c^2)$는 S₄ 의 지표표의 (1)에 의해 $\operatorname{cl}(c^2) = D$이고 $|D| = 3$이므로 [[class-equation|류 방정식]]의 (4)의 (ii)에 의해 원소가 $8$개이고, $c$와 $t$가 $c^2$와 교환되므로 그 곱인 $H$의 모든 원소(1)도 $c^2$와 교환되어 $H \subseteq C_{S_4}(c^2)$, 곧 $H = C_{S_4}(c^2)$이다. $x^{-1}c^2x = c^2$인 것은 정확히 $x \in C_{S_4}(c^2) = H$일 때이므로 $x^{-1}c^2x \ne c^2$이고, $x^{-1}c^2x \in D$이므로 ${}^{x}\lambda(c^2) = \lambda(x^{-1}c^2x) = \nu$이다. $y$를 $x^{-1}yx$로 보내는 함수는 $D$에서 $D$로의 전단사이므로 $(1\ 2)(3\ 4)$와 $(1\ 4)(2\ 3)$의 상은 $c^2$와 나머지 하나이고, ${}^{x}\lambda$는 이 두 원소에서 $1$과 $\nu$를 순서대로든 거꾸로든 갖는다. 값이 실수이므로
   $$
   \begin{aligned}
   &\langle \lambda|_V, {}^{x}\lambda \rangle_V \\
   &\quad = \tfrac{1}{4}\bigl(1 + \nu + \nu(1 + \nu)\bigr) \\
   &\quad = \tfrac{1}{4}(2 + 2\nu)
   \end{aligned}
   $$
   이다($\nu^2 = 1$). $1$차원 표현은 기약이므로([[irreducible-representation|기약 표현]]의 (1)) [[mackey-irreducibility-criterion|맥키의 기약 판정]]의 (3)에 의해 유도 표현이 기약인 것은 정확히 이 값이 모든 $x \notin H$에서 $0$, 곧 $\nu = -1$일 때이다.

4. 세 함수는 1차원 지표이다: $\operatorname{sgn}|_H$는 1차원 지표의 (1), $\varepsilon_{\langle c \rangle}$는 $[H : \langle c \rangle] = 2$이므로 왼쪽 잉여류가 둘인 부분군으로의 제한의 (1), $\mu$는 1차원 지표의 (5)에 의해서이다. $(1\ 2)(3\ 4)$는 짝치환이고 $\langle c \rangle = \{i, c, c^2, c^3\}$에 들지 않으므로 $\nu$는 차례로 $1$, $-1$, $-1$이다.
   - $\operatorname{sgn}|_H$: 유도 표현은 기약이 아니다. $H$의 원소에서 $\operatorname{sgn}$의 값은 $1, -1, 1, -1, -1, -1, 1, 1$이고 $\xi$의 값은 $2, 0, 2, 0, 0, 0, 2, 2$이다. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (2)로 $\operatorname{sgn}|_H$와 $u_{S_4}|_H$, $\operatorname{sgn}|_H$, $\chi|_H$, $\operatorname{sgn}\chi|_H$, $\xi|_H$의 내적을 계산하면 차례로 $0, 1, 0, 0, 1$이므로(예: $\xi$에서 $\frac{1}{8}(2 + 2 + 2 + 2) = 1$) $\operatorname{Ind}_H^{S_4}\operatorname{sgn}|_H = \operatorname{sgn} + \xi$이다.
   - $\varepsilon_{\langle c \rangle}$: 기약이다. $\operatorname{sgn}\chi$의 $H$의 원소 $i$, $c$, $c^2$, $c^3$, $t$, $(2\ 4)$, $(1\ 2)(3\ 4)$, $(1\ 4)(2\ 3)$에서의 값은 $3, 1, -1, 1, -1, -1, -1, -1$이고 $\varepsilon_{\langle c \rangle}$는 $1, 1, 1, 1, -1, -1, -1, -1$이므로 상호법칙의 (2)에 의해 내적은 $\frac{1}{8}(3 + 1 - 1 + 1 + 1 + 1 + 1 + 1) = 1$이다. 기약 지표 둘의 내적이 $0$이 아니므로 $\operatorname{Ind}_H^{S_4}\varepsilon_{\langle c \rangle} = \operatorname{sgn}\chi$이다.
   - $\mu$: 기약이다. $\mu$의 값은 같은 순서로 $1, -1, 1, -1, 1, 1, -1, -1$이고 $\chi$의 값은 $3, -1, -1, -1, 1, 1, -1, -1$이므로 내적은 $\frac{8}{8} = 1$이고 $\operatorname{Ind}_H^{S_4}\mu = \chi$이다.

   세 경우 모두 차원은 $[S_4 : H] = 3$으로 맞는다($1 + 2$, $3$, $3$).
:::

:::exercise[맥키 판정의 조건을 약하게 바꿀 수 없는 예]
앞 문제의 $S_4$, $H$, $c$, $t$, $V$, $\mu$를 쓴다.

1. $\theta = \chi|_H - \mu$가 $\operatorname{Irr}(H)$의 원소임을 보이고 값을 구하라.
2. $x \in S_4 - H$이면 ${}^{x}\theta \ne \theta|_V$이지만 $\langle \theta|_V, {}^{x}\theta \rangle_V \ne 0$임을 보여라.
3. $\operatorname{Ind}_H^{S_4}\theta$는 기약이 아님을 보이고, [[mackey-irreducibility-criterion|맥키의 기약 판정]]의 (2)로 $\langle \operatorname{Ind}_H^{S_4}\theta, \operatorname{Ind}_H^{S_4}\theta \rangle_{S_4}$를 구하라. 이 예는 판정의 (3)의 (ii)를 "모든 $x \in G - H$에서 ${}^{x}\theta \ne \theta|_{K_x}$"로 바꿀 수 없음을 보인다.
:::

:::solution
1. 앞 문제의 4에서 $H$의 원소 $i$, $c$, $c^2$, $c^3$, $t$, $(2\ 4)$, $(1\ 2)(3\ 4)$, $(1\ 4)(2\ 3)$에서 $\chi$의 값은 $3, -1, -1, -1, 1, 1, -1, -1$이므로 $\langle \chi|_H, \chi|_H \rangle_H = \frac{1}{8}(9 + 7) = 2$이고 $\langle \chi|_H, \mu \rangle_H = 1$이다. [[restriction-of-characters|제한한 지표]]의 (1), (3)에 의해 $\chi|_H$는 서로 다른 두 기약 지표의 합이고 그 하나가 $\mu$이므로 $\theta \in \operatorname{Irr}(H)$이다. 값은 차례로 $2, 0, -2, 0, 0, 0, 0, 0$이다.

2. 앞 문제의 2에 의해 $K_x = V$이고, 3의 증명처럼 $x^{-1}c^2x$는 $(1\ 2)(3\ 4)$나 $(1\ 4)(2\ 3)$이며 $x^{-1}(1\ 2)(3\ 4)x$, $x^{-1}(1\ 4)(2\ 3)x$ 가운데 정확히 하나가 $c^2$이다. 따라서 ${}^{x}\theta$의 $V$의 원소 $i$, $c^2$, $(1\ 2)(3\ 4)$, $(1\ 4)(2\ 3)$에서의 값은 $2$, $0$, 그리고 마지막 둘에서 $-2$와 $0$(어떤 순서로)이다. ${}^{x}\theta(c^2) = 0 \ne -2 = \theta(c^2)$이므로 ${}^{x}\theta \ne \theta|_V$이다. 그러나
   $$
   \begin{aligned}
   &\langle \theta|_V, {}^{x}\theta \rangle_V \\
   &\quad = \tfrac{1}{4}\bigl(2 \cdot 2 + 0 + 0 + 0\bigr) = 1
   \end{aligned}
   $$
   이다.

3. 2에 의해 맥키의 기약 판정의 (3)의 (ii)가 성립하지 않으므로 유도 표현은 기약이 아니다. 판정의 (2)에서 $x \in S_4 - H$는 $16$개이고 모두 $|K_x| = 4$, $n_x = 1$이며 $\langle \theta, \theta \rangle_H = 1$이므로
   $$
   \begin{aligned}
   &\langle \operatorname{Ind}_H^{S_4}\theta, \operatorname{Ind}_H^{S_4}\theta \rangle_{S_4} \\
   &\quad = 1 + \tfrac{1}{64} \cdot 16 \cdot 4 \cdot 1 = 2
   \end{aligned}
   $$
   이다. [[irreducibility-criterion|지표로 하는 기약 판정]]의 (4)에 의해 유도 표현은 동형이 아닌 두 기약 표현의 직합이다. 실제로 [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (2)로 $\chi$와 $\operatorname{sgn}\chi$와의 내적이 모두 $\frac{1}{8}(6 + 2) = 1$이므로 $\operatorname{Ind}_H^{S_4}\theta = \chi + \operatorname{sgn}\chi$이고, 차원은 $3 \cdot 2 = 6$이다.
:::
