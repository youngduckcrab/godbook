---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples, 1번 (p.57) — 문제 'D₄ 의 반사 하나가 만드는 부분군에서 유도하기'와 같은 종류(원소가 둘인 부분군에서 1차원 지표를 유도해 분해하기). 출처는 S₃ ⊇ ℤ₂ 에서 상호법칙으로 분해하고, 이 문제는 D₄ 에서 유도한 지표의 값을 식으로 계산한 뒤 분해한다"
  - ref: etingof-introduction-to-representation-theory
    loc: "4.8절 Induced Representations, Problem 4.31 (p.55) — 문제 '두 단계로 유도해 같은 지표 얻기'와 같은 발상(유도의 추이성). 출처는 추이성을 일반적으로 보이게 하고, 이 문제는 ⟨(1 2 3)⟩ ⊆ A₄ ⊆ S₄ 에서 두 길의 값을 계산해 맞춘다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "18장 Character of the Induced Representation, Exercise 18.10 (p.86) — 문제 '두 단계로 유도해 같은 지표 얻기'와 같은 발상(K ⊂ H ⊂ G 에서 Ind_H^G Ind_K^H W = Ind_K^G W)"
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples, 2번 (p.57) — 문제 '서로 다른 지표가 같은 표현으로 유도될 때'와 같은 현상(S₃ ⊇ ℤ₃ 에서 Ind C_ε = Ind C_{ε²}). 이 문제는 A₄ ⊇ V 의 세 1차원 지표에서 같은 현상을 본다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "19장 Fröbenius Reciprocity, Example 19.5 (p.89) — 문제 '서로 다른 지표가 같은 표현으로 유도될 때'와 같은 현상(D_m ⊇ ⟨a⟩ 에서 'r and m − r give the same character')"
added: 2026-12-20
---

:::exercise[D₄ 의 반사 하나가 만드는 부분군에서 유도하기]
$D_4$, $r$, $s$는 [[dihedral-group|이면체군]]의 것이고 $H = \{e, s\}$이다. $\varepsilon$, $\delta$, $\psi_1$은 [[character-table-of-dihedral-groups|이면체군의 지표표]]에서 $n = 4$로 둔 것이고, $\theta = \varepsilon|_H$로 둔다.

1. $H$가 $D_4$의 부분군이고 $\theta$가 $H$의 1차원 지표임을 보여라.
2. $x \in D_4$에 대하여 $x^{-1}sx = s$인 것은 정확히 $x \in \{e, r^2, s, r^2 s\}$일 때임을 보여라.
3. $\operatorname{Ind}_H^{D_4} u_H$와 $\operatorname{Ind}_H^{D_4} \theta$의 다섯 켤레류 $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$에서의 값을 구하라.
4. 두 함수를 $D_4$의 기약 지표의 합으로 나타내라.
:::

:::solution
1. [[dihedral-group|이면체군]]의 (5)에 의해 $s^2 = e$이므로 $s$의 거듭제곱은 $e$와 $s$뿐이고 $H = \langle s \rangle$이다. [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $H$는 $D_4$의 부분군이다. [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (4)에 의해 $\varepsilon$은 $D_4$의 1차원 지표이므로 [[linear-characters|1차원 지표]]의 (1)에 의해 $\varepsilon(e) = 1$이고 $\varepsilon$은 곱을 지킨다. 그 제한 $\theta$도 $\theta(e) = 1$이고 $H$의 곱을 지키므로, 같은 (1)에 의해 $\theta$는 $H$의 1차원 지표이다. $s$는 반사이므로 $\theta(s) = -1$이다.

2. 이면체군의 (2)에 의해 $x$는 어떤 정수 $k$에 대한 $r^k$이거나 $r^k s$이다. (4)에 의해 $(r^k)^{-1} = r^{-k}$, $(r^k s)^{-1} = r^k s$이고, (3)의 곱셈 규칙으로
   $$
   \begin{aligned}
   r^{-k} s\, r^k &= r^{-k}(r^0 s) r^k \\
   &= r^{-2k} s, \\
   (r^k s)\, s\, (r^k s) &= r^k\,(r^k s) \\
   &= r^{2k} s
   \end{aligned}
   $$
   이다. (3)에 의해 $r^{\pm 2k} s = s$인 것은 정확히 $4 \mid 2k$, 곧 $k$가 짝수일 때이다. $k$가 짝수인 $r^k$, $r^k s$는 (4)의 목록에서 $e$, $r^2$, $s$, $r^2 s$이다.

3. $f$를 $u_H$나 $\theta$라 하자. [[character-of-induced-representation|유도 표현의 지표]]의 (2)에 의해 $\operatorname{Ind}_H^{D_4} f$는 류함수이므로 각 켤레류의 한 원소에서 값을 구하면 된다. [[conjugacy-class|켤레류]]의 정의에 의해 $x^{-1}gx \in \operatorname{cl}(g)$이다.
   - $e$에서: 유도 표현의 지표의 (4)의 (i)에 의해 값은 $[D_4 : H] \cdot f(e) = 4$이다($|D_4| = 8$, $|H| = 2$, [[lagrange-theorem|라그랑주 정리]]의 (1)).
   - $r^2$, $r$, $rs$에서: [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (2)와 (3)의 (iii)에 의해 $\operatorname{cl}(r^2) = \{r^2\}$, $\operatorname{cl}(r) = \{r, r^3\}$, $\operatorname{cl}(rs) = \{rs, r^3 s\}$이고, 이면체군의 (4)에 의해 이 원소들은 $e$도 $s$도 아니므로 모든 $x$에서 $x^{-1}gx \notin H$이다. (4)의 (ii)에 의해 값은 $0$이다.
   - $s$에서: (1)의 집합 $E_s = \{x : x^{-1}sx \in H\}$는 $x^{-1}sx \ne e$이므로 $\{x : x^{-1}sx = s\}$이고, 2에 의해 원소가 $4$개이다. (1)에 의해 값은 $\frac{1}{2} \cdot 4 \cdot f(s) = 2f(s)$이다.

   따라서 값은 차례로 $\operatorname{Ind}_H^{D_4} u_H$가 $4, 0, 0, 2, 0$이고 $\operatorname{Ind}_H^{D_4} \theta$가 $4, 0, 0, -2, 0$이다.

4. 이면체군의 지표표의 (6)에서 $n = 4$, $q = 2$로 두면 $D_4$의 기약 지표의 다섯 켤레류의 대표 $e$, $r^2$, $r$, $s$, $rs$에서의 값은

   | | $e$ | $r^2$ | $r$ | $s$ | $rs$ |
   |---|---|---|---|---|---|
   | $u_{D_4}$ | $1$ | $1$ | $1$ | $1$ | $1$ |
   | $\varepsilon$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
   | $\delta$ | $1$ | $1$ | $-1$ | $1$ | $-1$ |
   | $\varepsilon\delta$ | $1$ | $1$ | $-1$ | $-1$ | $1$ |
   | $\psi_1$ | $2$ | $-2$ | $0$ | $0$ | $0$ |

   이고 모두 실수이다. $F = \operatorname{Ind}_H^{D_4} f$는 $e$와 $\operatorname{cl}(s)$(원소 $2$개) 밖에서 $0$이므로 [[class-function|류함수와 그 내적]]의 내적의 정의로, 기약 지표 $\varphi$마다
   $$
   \begin{aligned}
   \langle F, \varphi \rangle_{D_4} &= \tfrac{1}{8}\bigl(4\varphi(e) \\
   &\qquad + 2 \cdot 2f(s)\varphi(s)\bigr) \\
   &= \tfrac{1}{2}\bigl(\varphi(e) + f(s)\varphi(s)\bigr)
   \end{aligned}
   $$
   이다. $f = u_H$이면 차례로 $1, 0, 1, 0, 1$이고, $f = \theta$이면 $0, 1, 0, 1, 1$이다. 유도 표현의 지표의 (5)에 의해 $F$는 유도 표현의 지표이므로 [[irreducible-characters|기약 지표 전체]]의 (5)에 의해
   $$
   \begin{aligned}
   \operatorname{Ind}_H^{D_4} u_H &= u_{D_4} + \delta + \psi_1, \\
   \operatorname{Ind}_H^{D_4} \theta &= \varepsilon + \varepsilon\delta + \psi_1
   \end{aligned}
   $$
   이다. $e$에서의 값으로 확인하면 $1 + 1 + 2 = 4$이다.
:::

:::exercise[조각을 한 바퀴 돌리는 사상의 거듭제곱]
$V$는 $\mathbb{C}$ 위의 유한차원 벡터공간이고, $k \ge 2$인 정수 $k$에 대하여 $V$는 부분공간의 족 $V_1, \dots, V_k$의 내부 직합이다. $T \in L(V, V)$가 $1 \le i \le k - 1$에서 $T(V_i) \subseteq V_{i+1}$이고 $T(V_k) \subseteq V_1$을 만족한다고 하자.

1. $1 \le j \le k - 1$인 모든 정수 $j$에서 $\operatorname{tr}(T^j) = 0$임을 보여라.
2. $j = k$이면 1의 결론이 성립하지 않을 수 있음을 $k = 2$인 예로 보여라.
:::

:::solution
1. $I = \{1, \dots, k\}$이고 $\pi : I \to I$를 $i \le k - 1$이면 $\pi(i) = i + 1$, $\pi(k) = 1$로 정한다. 가정은 모든 $i \in I$와 $v \in V_i$에서 $Tv \in V_{\pi(i)}$라는 것이다. $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 모든 $v \in V_i$에서 $T^j v \in V_{\pi^j(i)}$이다. 또 $j$에 대한 귀납으로, $0 \le j \le k - 1$이면 $\pi^j(i)$는 $i + j \le k$일 때 $i + j$이고 $i + j > k$일 때 $i + j - k$이다.

   $1 \le j \le k - 1$이라 하자. $i + j \le k$이면 $\pi^j(i) = i + j \ne i$이고, $i + j > k$이면 $\pi^j(i) = i - (k - j)$이고 $k - j \ge 1$이므로 $\pi^j(i) \ne i$이다. 곧 $\pi^j$의 고정점은 없다. [[trace-of-a-block-permuting-map|조각을 옮기는 사상의 대각합]]의 (3)을 $T^j$와 $\pi^j$에 쓰면 $I_{\pi^j} = \emptyset$이므로 $\operatorname{tr}(T^j) = 0$이다.

2. $V = \mathbb{C}^2$, $V_1 = \operatorname{span}\{e_1\}$, $V_2 = \operatorname{span}\{e_2\}$이고 $T$가 $e_1$을 $e_2$로, $e_2$를 $e_1$로 보내는 선형사상이라 하자. 그러면 가정이 성립하고 $\operatorname{tr} T = 0$이다. 그러나 $T^2 = i_V$이므로 $\operatorname{tr}(T^2) = 2 \ne 0$이다. $\pi^2$는 항등함수라 모든 조각이 고정되고, (3)의 합이 $\operatorname{tr}(T^2|_{V_1}) + \operatorname{tr}(T^2|_{V_2}) = 1 + 1$이 된다.
:::

:::exercise[류함수를 곱하고 유도하기]
$G$는 유한군이고 $H$는 그 부분군이다. $f \in \mathbb{C}^H$이고 $\psi$는 $G$ 위의 류함수이며, $\psi|_H$는 $\psi$를 $H$로 제한한 함수이다.

1. $\operatorname{Ind}_H^G(\psi|_H\, f) = \psi \cdot \operatorname{Ind}_H^G f$임을 보여라. 여기서 곱은 점마다의 곱이다.
2. $(V, \rho)$가 $G$의 표현이고 $(W, \sigma)$가 $H$의 표현이면, $H$의 표현 $(V, \rho|_H)$와 $(W, \sigma)$의 텐서곱을 $G$로 유도한 표현은 $(V, \rho)$와 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$의 텐서곱과 동형임을 보여라.
3. 첫 문제의 $D_4$, $H$, $\theta = \varepsilon|_H$에서 2를 써서 $\operatorname{Ind}_H^{D_4}\theta = \varepsilon \cdot \operatorname{Ind}_H^{D_4} u_H$를 확인하라.
:::

:::solution
1. $g \in G$라 하자. [[character-of-induced-representation|유도 표현의 지표]]의 (1)에 의해 $E_g = \{x \in G : x^{-1}gx \in H\}$로 두면
   $$
   \begin{aligned}
   &\operatorname{Ind}_H^G(\psi|_H f)(g) \\
   &\quad = \tfrac{1}{|H|} \sum_{x \in E_g} \psi(x^{-1}gx) \\
   &\qquad\qquad f(x^{-1}gx)
   \end{aligned}
   $$
   이다. $\psi$는 류함수이므로 $\psi(x^{-1}gx) = \psi(g)$이고, 합에서 $\psi(g)$를 묶어 내면 오른쪽은 $\psi(g) \cdot \frac{1}{|H|} \sum_{x \in E_g} f(x^{-1}gx) = \psi(g)\,(\operatorname{Ind}_H^G f)(g)$이다. 다시 (1)을 쓴 것이다.

2. [[restriction-of-characters|제한한 지표]]의 (1)에 의해 $(V, \rho|_H)$의 지표는 $\chi_V|_H$이고, [[tensor-product-of-representations|표현의 텐서곱]]의 (2)를 군 $H$에 쓰면 $H$의 텐서곱의 지표는 $\chi_V|_H\,\chi_W$이다. 유도 표현의 지표의 (5)와 1(지표는 류함수이다: [[character-of-a-representation|표현의 지표]]의 (2))에 의해 유도한 표현의 지표는
   $$
   \begin{aligned}
   &\operatorname{Ind}_H^G(\chi_V|_H\,\chi_W) \\
   &\quad = \chi_V \cdot \operatorname{Ind}_H^G \chi_W \\
   &\quad = \chi_V\, \chi_{\operatorname{Ind}_H^G W}
   \end{aligned}
   $$
   이고, 이것은 표현의 텐서곱의 (2)에 의해 $(V \otimes \operatorname{Ind}_H^G W, \rho \otimes \widetilde{\sigma})$의 지표이다. 두 표현의 지표가 같으므로 [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

3. 1에서 $f = u_H$, $\psi = \varepsilon$으로 두면 $\varepsilon|_H\, u_H = \theta$이므로 $\operatorname{Ind}_H^{D_4}\theta = \varepsilon \cdot \operatorname{Ind}_H^{D_4} u_H$이다. 첫 문제의 4에서 $\operatorname{Ind}_H^{D_4} u_H = u_{D_4} + \delta + \psi_1$이므로 오른쪽은 $\varepsilon + \varepsilon\delta + \varepsilon\psi_1$이다. $\psi_1$은 반사에서 $0$이므로 $\varepsilon\psi_1 = \psi_1$이고, 첫 문제의 4에서 구한 $\operatorname{Ind}_H^{D_4}\theta = \varepsilon + \varepsilon\delta + \psi_1$과 맞는다.
:::

:::exercise[A₄ 의 원소 둘인 부분군에서 유도하기]
$A_4$, $i$, $D$, $C$는 [[alternating-group|교대군]]의 (5)의 것이고, $\lambda_0$, $\lambda_1$, $\lambda_2$, $\chi$는 [[character-table-of-a4|A₄ 의 지표표]]의 것이다. $d = (1\ 2)(3\ 4)$, $H = \{i, d\}$로 두고, $\theta(i) = 1$, $\theta(d) = -1$인 함수를 $\theta \in \mathbb{C}^H$로 쓴다.

1. 유한군 $G$와 $g \in G$, $c \in \operatorname{cl}(g)$에 대하여 $x^{-1}gx = c$인 $x \in G$가 정확히 $|G| / |\operatorname{cl}(g)|$개임을 보여라.
2. $H$가 $A_4$의 부분군이고 $\theta$가 $H$의 1차원 지표임을 보여라.
3. $\operatorname{Ind}_H^{A_4} u_H$와 $\operatorname{Ind}_H^{A_4} \theta$의 네 켤레류에서의 값을 구하고, 각각을 $A_4$의 기약 지표의 합으로 나타내라.
:::

:::solution
1. $c = x_0^{-1}gx_0$인 $x_0 \in G$를 하나 잡는다. $x^{-1}gx = x_0^{-1}gx_0$인 것은 양쪽에 왼쪽에서 $x_0$, 오른쪽에서 $x_0^{-1}$을 곱하면 정확히 $y = x_0 x^{-1}$가 $ygy^{-1} = g$, 곧 $yg = gy$를 만족할 때이다. 따라서 그런 $x$ 전체는 $\{y^{-1}x_0 : y \in C_G(g)\}$이고, $y$를 $y^{-1}x_0$로 보내는 함수는 단사이므로 원소의 개수는 $|C_G(g)|$이다($C_G(g)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것). [[class-equation|류 방정식]]의 (4)의 (ii)와 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|\operatorname{cl}(g)| = [G : C_G(g)] = |G| / |C_G(g)|$이다.

2. $d$의 위수는 $2$이므로(교대군의 (5)) $d^2 = i$이고 $H = \langle d \rangle$이며, [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $H$는 $A_4$의 부분군이다. $H$의 두 원소의 곱은 $i \cdot i = i$, $i \cdot d = d \cdot i = d$, $d \cdot d = i$이고, 각 경우 $\theta$의 값도 곱이 된다($(-1)(-1) = 1$). $\theta(i) = 1$이므로 [[linear-characters|1차원 지표]]의 (1)에 의해 $\theta$는 1차원 지표이다.

3. $f$를 $u_H$나 $\theta$라 하자. [[character-of-induced-representation|유도 표현의 지표]]의 (2)에 의해 켤레류마다 한 원소에서 값을 구한다. A₄ 의 지표표의 (1)에 의해 켤레류는 $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$이고 크기는 $1, 3, 4, 4$이다.
   - $i$에서: (4)의 (i)에 의해 $[A_4 : H] \cdot 1 = 6$이다.
   - $g = d$에서: $x^{-1}dx \in D$이고 $D \cap H = \{d\}$이므로 $E_d = \{x : x^{-1}dx = d\}$이며, 1에 의해 원소가 $12/3 = 4$개이다. (1)에 의해 값은 $\frac{1}{2} \cdot 4 \cdot f(d) = 2f(d)$이다.
   - $(1\ 2\ 3)$, $(1\ 3\ 2)$에서: 켤레는 그 켤레류 안, 곧 $C$ 안에 있고 $C \cap H = \emptyset$이므로 (4)의 (ii)에 의해 $0$이다.

   따라서 $\operatorname{Ind}_H^{A_4} u_H$의 값은 $6, 2, 0, 0$이고 $\operatorname{Ind}_H^{A_4}\theta$의 값은 $6, -2, 0, 0$이다. $F$를 둘 가운데 하나라 하면 $F$는 $i$와 $D$ 밖에서 $0$이므로, [[class-function|류함수와 그 내적]]의 내적으로
   $$
   \begin{aligned}
   &\langle F, \varphi \rangle_{A_4} \\
   &\quad = \tfrac{1}{12}\bigl(6\,\overline{\varphi(i)} + 3 F(d)\,\overline{\varphi(d)}\bigr)
   \end{aligned}
   $$
   이다. 지표표에서 $\lambda_k(i) = \lambda_k(d) = 1$, $\chi(i) = 3$, $\chi(d) = -1$이다.
   - $F = \operatorname{Ind}_H^{A_4} u_H$: $\lambda_k$와의 내적은 $(6 + 6)/12 = 1$, $\chi$와의 내적은 $(18 - 6)/12 = 1$이다.
   - $F = \operatorname{Ind}_H^{A_4}\theta$: $\lambda_k$와의 내적은 $(6 - 6)/12 = 0$, $\chi$와의 내적은 $(18 + 6)/12 = 2$이다.

   유도 표현의 지표의 (5)와 [[irreducible-characters|기약 지표 전체]]의 (5)에 의해
   $$
   \begin{aligned}
   \operatorname{Ind}_H^{A_4} u_H &= \lambda_0 + \lambda_1 + \lambda_2 + \chi, \\
   \operatorname{Ind}_H^{A_4} \theta &= 2\chi
   \end{aligned}
   $$
   이다. $i$에서의 값은 각각 $1 + 1 + 1 + 3 = 6$, $2 \cdot 3 = 6$으로 맞는다.
:::

:::exercise[두 단계로 유도해 같은 지표 얻기]
$S_4$, $i$, $T$, $D$, $C$, $F$, $\chi$, $\xi$는 [[character-table-of-s4|S₄ 의 지표표]]의 것이고 $A_4$는 [[alternating-group|교대군]]의 것이다. [[character-table-of-a4|A₄ 의 지표표]]의 $\chi$는 이 문제에서 $\chi'$으로 쓰고 그 $\lambda_0$, $\lambda_1$, $\lambda_2$는 그대로 쓴다. $K = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$로 둔다.

1. $K$가 $A_4$의 부분군임을 보이고 $\operatorname{Ind}_K^{A_4} u_K$의 값을 구해 $\lambda_0 + \chi'$임을 보여라.
2. $\operatorname{Ind}_K^{S_4} u_K$의 값을 직접 구하라.
3. $\operatorname{Ind}_{A_4}^{S_4}(\lambda_0 + \chi')$의 값을 구해 2와 같음을 확인하고, 이 함수를 $S_4$의 기약 지표의 합으로 나타내라.
:::

:::solution
앞 문제의 1(켤레가 주어진 원소인 $x$의 개수)을 쓴다.

1. $(1\ 2\ 3)^2 = (1\ 3\ 2)$이고 $(1\ 2\ 3)^3 = i$이므로 $K = \langle (1\ 2\ 3) \rangle$는 [[cyclic-subgroup|순환 부분군]]이고 $A_4$의 부분군이다. [[character-of-induced-representation|유도 표현의 지표]]의 (4)의 (i)에 의해 $i$에서의 값은 $[A_4 : K] = 4$이다. A₄ 의 지표표의 (1)에 의해 $\operatorname{cl}((1\ 2\ 3)) \cap K = \{(1\ 2\ 3)\}$이므로 $g = (1\ 2\ 3)$이면 $E_g = \{x \in A_4 : x^{-1}gx = g\}$이고 원소가 $12/4 = 3$개이다. (1)에 의해 값은 $\frac{1}{3} \cdot 3 = 1$이다. 같은 셈으로 $(1\ 3\ 2)$에서도 $1$이다. $D$의 켤레는 $D$에 있고 $D \cap K = \emptyset$이므로 $D$에서는 $0$이다. 따라서 값은 $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$에서 차례로 $4, 0, 1, 1$이다.

   $\omega = \omega_3$이면 $\omega + \omega^2 = -1$이므로 $k = 1, 2$에서 $\langle \cdot, \lambda_k \rangle_{A_4} = \frac{1}{12}(4 + 4\overline{\omega^k} + 4\overline{\omega^{2k}}) = \frac{1}{12}(4 - 4) = 0$이고, $\lambda_0$과의 내적은 $\frac{12}{12} = 1$, $\chi'$과의 내적은 $\frac{12}{12} = 1$이다. [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 $\operatorname{Ind}_K^{A_4} u_K = \lambda_0 + \chi'$이다.

2. $i$에서는 $[S_4 : K] = 8$이다. $g \in C$이면 S₄ 의 지표표의 (1)에 의해 $\operatorname{cl}(g) = C$이고 $C \cap K = \{(1\ 2\ 3), (1\ 3\ 2)\}$이다. 이 두 원소 각각에 $x^{-1}gx$가 그 원소인 $x \in S_4$가 $24/8 = 3$개씩 있으므로 $|E_g| = 6$이고 값은 $\frac{1}{3} \cdot 6 = 2$이다. $T$, $D$, $F$의 원소의 켤레는 각각 $T$, $D$, $F$에 있고 이 셋은 $K$와 만나지 않으므로 값은 $0$이다. 따라서 값은 $\{i\}$, $T$, $D$, $C$, $F$에서 차례로 $8, 0, 0, 2, 0$이다.

3. [[alternating-group|교대군]]의 (2)에 의해 $[S_4 : A_4] = 2$이고, (1)에 의해 $A_4$는 정규부분군이다. 유도 표현의 지표의 (4)의 (iii)에 의해 $f = \lambda_0 + \chi'$을 유도한 함수는 홀치환($T \cup F$)에서 $0$이고, $g \in A_4$에서 $\frac{1}{12}\sum_{x \in S_4} f(x^{-1}gx)$이다.
   - $g = i$: $\frac{1}{12} \cdot 24 \cdot 4 = 8$.
   - $g \in D$: $x^{-1}gx \in D$이고 $f$는 $D$에서 $0$이므로 $0$.
   - $g \in C$: $x^{-1}gx$는 $C$의 각 원소에 $3$번씩 닿고, $f$는 $C$의 모든 원소에서 $1$이므로 $\frac{1}{12} \cdot 24 = 2$.

   값 $8, 0, 0, 2, 0$은 2와 같다. 이것은 [[transitivity-of-induction|유도의 추이성]]의 (1)과 1이 말하는 것이다. S₄ 의 지표표로 기약 지표 $\varphi$와의 내적은 $\frac{1}{24}(8\varphi(i) + 8 \cdot 2\varphi(C))$이고 $u_{S_4}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$에서 차례로 $1, 1, 1, 1, 0$이다. 따라서
   $$
   \begin{aligned}
   \operatorname{Ind}_K^{S_4} u_K = {}&u_{S_4} + \operatorname{sgn} \\
   &+ \chi + \operatorname{sgn}\chi
   \end{aligned}
   $$
   이고 $i$에서 $1 + 1 + 3 + 3 = 8$이다.
:::

:::exercise[서로 다른 지표가 같은 표현으로 유도될 때]
$A_4$, $i$, $D$, $C$와 $V = \{i\} \cup D$는 [[alternating-group|교대군]]의 (5), (6)의 것이고 $\chi$는 [[character-table-of-a4|A₄ 의 지표표]]의 것이다. $d \in D$마다 $\theta_d \in \mathbb{C}^V$를 $\theta_d(i) = \theta_d(d) = 1$이고 $D - \{d\}$의 두 원소에서 $-1$인 함수로 둔다.

1. 세 함수 $\theta_d$ ($d \in D$)가 $V$의 서로 다른 1차원 지표임을 보여라.
2. 모든 $d \in D$에서 $\operatorname{Ind}_V^{A_4}\theta_d = \chi$임을 보여라.
3. [[transitivity-of-induction|유도의 추이성]]의 (4)는 "동형인 두 표현을 유도하면 동형"이라고 말한다. 그 역, 곧 "유도한 두 표현이 동형이면 처음 두 표현도 동형"이 거짓임을 보여라.
:::

:::solution
1. 교대군의 (6)에 의해 $V$는 $A_4$의 부분군이고 $|V| = 4$이다. $d^2 = i$이므로 $\{i, d\} = \langle d \rangle$는 [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 부분군이고 $[V : \{i, d\}] = 2$이다([[lagrange-theorem|라그랑주 정리]]의 (1)). $\theta_d$는 $\{i, d\}$에서 $1$, 그 밖에서 $-1$이므로 [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]의 $\varepsilon_{\{i, d\}}$이고, 그 (1)에 의해 $V$의 1차원 지표이다. $d \ne d'$이면 $\theta_d(d) = 1 \ne -1 = \theta_{d'}(d)$이므로 셋은 서로 다르다.

2. [[character-of-induced-representation|유도 표현의 지표]]의 (2)에 의해 켤레류마다 한 원소에서 값을 구한다. $i$에서는 (4)의 (i)에 의해 $3 \cdot 1 = 3$이다. $g \in C$이면 그 켤레는 A₄ 의 지표표의 (1)의 켤레류 안, 곧 $C$ 안에 있고 $C \cap V = \emptyset$이므로 (4)의 (ii)에 의해 $0$이다. $g \in D$이면 켤레류가 $D \subseteq V$이므로 $E_g = A_4$이고, 넷째 문제의 1에 의해 $x^{-1}gx$는 $D$의 세 원소에 $12/3 = 4$번씩 닿는다. (1)에 의해 값은
   $$
   \tfrac{1}{4} \cdot 4\bigl(1 + (-1) + (-1)\bigr) = -1
   $$
   이다. 따라서 $\operatorname{Ind}_V^{A_4}\theta_d$의 값은 $3, -1, 0, 0$이고, 지표표의 $\chi$와 같다.

3. $\theta_d$를 지표로 갖는 $V$의 $1$차원 표현을 $(\mathbb{C}^1, \sigma_d)$라 하자([[linear-characters|1차원 지표]]의 (2)). $d \ne d'$이면 지표가 다르므로 [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이 아니다. 그러나 유도 표현의 지표의 (5)와 2에 의해 두 유도 표현의 지표는 모두 $\chi$이므로, 같은 (1)에 의해 두 유도 표현은 동형이다.
:::
