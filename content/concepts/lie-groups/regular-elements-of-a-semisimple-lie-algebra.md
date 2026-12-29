---
title: 반단순 리 대수의 정칙 원소
title_en: Regular Elements of a Semisimple Lie Algebra
aliases: [강정칙 원소, 정칙 반단순 원소, 리 대수의 계수, regular semisimple element, strongly regular element, rank of a Lie algebra]
kind: theorem
field: lie-groups
msc: ["17B20", "17B22"]
level: undergrad
summary: 딸림 사상의 고윳값 0의 중복도가 가장 작은 원소를 정칙이라 한다. 정칙 원소의 중심화는 극대 토랄 부분대수이고 모든 극대 토랄 부분대수가 이렇게 나온다. 그래서 극대 토랄 부분대수의 차원은 리 대수만으로 정해진다.
requires: [lie-algebra, ideals-and-centralizers-in-a-lie-algebra, derivations-and-jordan-decomposition-in-semisimple-lie-algebras, root-space-decomposition, automorphisms-from-nilpotent-elements, substitution-in-several-variables, dimension-over-a-field, radical-of-a-lie-algebra, open-set-in-metric-space, toral-subalgebra, continuously-differentiable-rules, continuously-differentiable-map, root-spaces-are-one-dimensional, root-system-of-a-semisimple-lie-algebra, base-of-a-root-system, rank-nullity-over-a-field, determinant-over-a-commutative-ring, factor-theorem-for-polynomials, inverse-function-theorem, jordan-chevalley-decomposition-over-c, root-system-of-sl-n]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "20절 Structure of semisimple Lie algebras, II, 20.1 Strongly regular (regular semisimple) elements, Example 20.1, Definition 20.2, Example 20.3, Lemma 20.4, Lemma 20.5, p.100, Proposition 20.6, Lemma 20.7, p.101, 20.2 Conjugacy of Cartan subalgebras, Theorem 20.8, p.101–102, Corollary 20.9 와 그 뒤의 글, p.102"
    checked: original
    note: "출처의 strongly regular 가 이 항목의 정칙이다. 출처에서 그냥 regular 라 하는 것은 중심화의 차원이 계수와 같은 원소로, 다른 뜻이다. 결과와 순서는 출처를 따르고 증명의 도구를 바꾸었다. 특성다항식의 계수 대신 행렬식 하나로 정칙을 가려내고, 리 군과 그 딸림 작용 대신 멱영원에서 나온 자기동형의 합성을 써서 극대 토랄 부분대수의 원소들을 옮긴 것이 열린집합을 채운다는 것을 보인다. (2)의 (ii)는 Lemma 20.4 의 증명에 나오는, 복소직선에서 유한 개의 점만 빠진다는 논법이다. 정칙 원소의 중심화가 극대 토랄 부분대수라는 것을 출처는 엥겔 정리와 킬링 형식으로 증명하고, 이 항목은 추상 조르당 분해와 차원 비교로 증명한다. x 의 반단순 부분의 중심화가 x 를 품는 극대 토랄 부분대수라는 것에서 x 가 ad-대각화 가능이라고 하는 것은 Corollary 20.9 의 (i)과 같은 논법이다. 예 '$\\mathfrak{sl}_n(\\mathbb{C})$의 대각행렬' 은 Example 20.1, 20.3 과, 확인 질문 '$x \\in L^{\\mathrm{reg}}$를 품는 극대 토랄 부분대수는 몇 개인가?' 는 Corollary 20.9 의 (ii)와 겹친다. 반례 '중심화의 차원이 가장 작아도 정칙이 아닐 수 있다' 는 Corollary 20.9 뒤의 글에서 드는 멱영인 조르당 블록의 2차인 경우이다."
  - ref: hall-groups-and-representations
    loc: "6장 The Representations of SU(3), and Beyond, 7절 Complex Semisimple Lie Algebras, Theorem 6.25, p.115, Definition 6.26, p.116"
    checked: original
    note: "카르탕 부분대수의 차원이 모두 같다는 (4)의 마지막 문장을 증명 없이 적고, 그 차원을 계수로 정의한다. 이 항목은 계수를 퇴화도의 최솟값으로 정의하고 차원과 같다는 것을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{ad}(x)$는 [[lie-algebra|리 대수]], 중심화 $C_L(x)$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], ad-대각화 가능은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]], 근은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $\mathcal{E}(L)$은 [[automorphisms-from-nilpotent-elements|멱영원에서 나온 자기동형]], $n$변수 다항식에 대입한 값은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다.

$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] 리 대수이고 [[radical-of-a-lie-algebra|반단순]]이며 $N = \dim_{\mathbb{C}} L$이라 하자. $L = \{0_L\}$도 허락한다. $x \in L$에 대하여
$$
\nu(x) = \dim_{\mathbb{C}} \operatorname{Ker} \operatorname{ad}(x)^N
$$
을 $x$의 **퇴화도**(nullity)라 한다. $\nu(x)$($x \in L$) 가운데 가장 작은 수를 $L$의 **계수**(rank)라 하고 $r(L)$로 쓴다. $\nu(x) = r(L)$인 $x \in L$을 $L$의 **정칙 원소**(regular element)라 하고, 그 전체를 $L^{\mathrm{reg}}$로 쓴다. 근계의 밑을 다룰 때의 $\Phi$-정칙인 벡터와는 다른 말이다.

$N \ge 1$이면 $L$의 기저 $b_1, \dots, b_N$을 잡고 $\sum_k (s_k + t_k\mathrm{i})b_k$($s_k, t_k \in \mathbb{R}$)를 $(s_1, t_1, \dots, s_N, t_N) \in \mathbb{R}^{2N}$과 짝지어, $\mathbb{R}^{2N}$의 [[open-set-in-metric-space|열린집합]]에 대응하는 $L$의 부분집합을 $L$의 **열린집합**이라 한다. 이것은 기저를 고르는 데 달려 있지 않다. 다음이 성립한다. $\mathfrak{t}$는 $L$의 임의의 [[toral-subalgebra|극대 토랄 부분대수]]이고 $\Phi$는 $\mathfrak{t}$에 관한 $L$의 근의 집합이다.

1. (퇴화도) $\varphi : L \to L$이 리 대수의 동형사상이면 모든 $x \in L$에서 $\nu(\varphi(x)) = \nu(x)$이고, 따라서 $\varphi(L^{\mathrm{reg}}) = L^{\mathrm{reg}}$이다. $h \in \mathfrak{t}$이면
   $$
   \begin{aligned}
   \nu(h) &= \dim_{\mathbb{C}} \mathfrak{t} \\
   &\quad + |\{\alpha \in \Phi : \alpha(h) = 0\}|
   \end{aligned}
   $$
   이다. 모든 $\alpha \in \Phi$에서 $\alpha(h) \ne 0$인 $h \in \mathfrak{t}$가 있다.
2. (다항식으로 가려내기) $N \ge 1$이고 $L$의 기저를 하나 잡았다고 하자. $p \in L^{\mathrm{reg}}$이면 다음을 만족하는 $P \in \mathbb{C}[X_1, \dots, X_N]$이 있다. $P(x)$를 $x \in L$의 좌표를 대입한 값이라 하면, $P(p) \ne 0$이고, $P(x) \ne 0$인 모든 $x \in L$은 정칙이다. 따라서
   - (i) $L^{\mathrm{reg}}$는 $L$의 열린집합이다.
   - (ii) $x, y \in L$이고 둘 가운데 적어도 하나가 정칙이면, $x + s(y - x) \notin L^{\mathrm{reg}}$인 $s \in \mathbb{C}$는 유한 개이다.
3. (열린집합을 채운다) $N \ge 1$이고 $h_0 \in \mathfrak{t}$이며 모든 $\alpha \in \Phi$에서 $\alpha(h_0) \ne 0$이라 하자. 그러면 $h_0 \in W$인 $L$의 열린집합 $W$가 있어, 모든 $z \in W$를 $g \in \mathcal{E}(L)$과 $h \in \mathfrak{t}$로 $z = g(h)$로 쓸 수 있다.
4. (계수와 차원) $\dim_{\mathbb{C}} \mathfrak{t} = r(L)$이고
   $$
   \begin{aligned}
   &\mathfrak{t} \cap L^{\mathrm{reg}} \\
   &= \{h \in \mathfrak{t} : \alpha(h) \ne 0 \ (\alpha \in \Phi)\}
   \end{aligned}
   $$
   이다. 특히 $L$의 극대 토랄 부분대수의 차원은 모두 같다.
5. (중심화) $x \in L^{\mathrm{reg}}$이면 $x$는 ad-대각화 가능이고 $C_L(x)$는 $L$의 극대 토랄 부분대수이다. 거꾸로 $h \in \mathfrak{t} \cap L^{\mathrm{reg}}$이면 $C_L(h) = \mathfrak{t}$이고, 이런 $h$가 있다. 곧 $L$의 극대 토랄 부분대수는 정확히 $x \in L^{\mathrm{reg}}$에 대한 $C_L(x)$이다.
:::

:::english
The map $\operatorname{ad}(x)$, the centralizer $C_L(x)$, ad-diagonalizable elements, roots, the group $\mathcal{E}(L)$ and values of polynomials in $n$ variables are as defined earlier.

Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and $N = \dim_{\mathbb{C}} L$. The case $L = \{0_L\}$ is allowed. For $x \in L$ the number $\nu(x) = \dim_{\mathbb{C}} \operatorname{Ker} \operatorname{ad}(x)^N$ is called the **nullity** of $x$. The least of the numbers $\nu(x)$, $x \in L$, is called the **rank** of $L$ and written $r(L)$. An element $x \in L$ with $\nu(x) = r(L)$ is called a **regular element** of $L$, and the set of all of them is written $L^{\mathrm{reg}}$. This is different from the notion of a $\Phi$-regular vector used for bases of root systems.

If $N \ge 1$, take a basis $b_1, \dots, b_N$ of $L$ and pair $\sum_k (s_k + t_k\mathrm{i})b_k$ ($s_k, t_k \in \mathbb{R}$) with $(s_1, t_1, \dots, s_N, t_N) \in \mathbb{R}^{2N}$. The subsets of $L$ corresponding to open sets of $\mathbb{R}^{2N}$ are called the **open sets** of $L$. They do not depend on the choice of basis. The following hold, where $\mathfrak{t}$ is any maximal toral subalgebra of $L$ and $\Phi$ is the set of roots of $L$ with respect to $\mathfrak{t}$.

1. (Nullity) If $\varphi : L \to L$ is an isomorphism of Lie algebras, then $\nu(\varphi(x)) = \nu(x)$ for all $x \in L$, and hence $\varphi(L^{\mathrm{reg}}) = L^{\mathrm{reg}}$. For $h \in \mathfrak{t}$ we have $\nu(h) = \dim_{\mathbb{C}} \mathfrak{t} + |\{\alpha \in \Phi : \alpha(h) = 0\}|$. There is $h \in \mathfrak{t}$ with $\alpha(h) \ne 0$ for all $\alpha \in \Phi$.
2. (Detection by a polynomial) Let $N \ge 1$ and fix a basis of $L$. If $p \in L^{\mathrm{reg}}$, there is $P \in \mathbb{C}[X_1, \dots, X_N]$ with the following property. Writing $P(x)$ for the value at the coordinates of $x \in L$, we have $P(p) \ne 0$, and every $x \in L$ with $P(x) \ne 0$ is regular. Hence
   - (i) $L^{\mathrm{reg}}$ is an open set of $L$.
   - (ii) If $x, y \in L$ and at least one of them is regular, there are only finitely many $s \in \mathbb{C}$ with $x + s(y - x) \notin L^{\mathrm{reg}}$.
3. (Filling an open set) Let $N \ge 1$ and let $h_0 \in \mathfrak{t}$ satisfy $\alpha(h_0) \ne 0$ for all $\alpha \in \Phi$. Then there is an open set $W$ of $L$ with $h_0 \in W$ such that every $z \in W$ can be written $z = g(h)$ with $g \in \mathcal{E}(L)$ and $h \in \mathfrak{t}$.
4. (Rank and dimension) $\dim_{\mathbb{C}} \mathfrak{t} = r(L)$, and $\mathfrak{t} \cap L^{\mathrm{reg}}$ is the set of $h \in \mathfrak{t}$ with $\alpha(h) \ne 0$ for all $\alpha \in \Phi$. In particular all maximal toral subalgebras of $L$ have the same dimension.
5. (Centralizers) If $x \in L^{\mathrm{reg}}$, then $x$ is ad-diagonalizable and $C_L(x)$ is a maximal toral subalgebra of $L$. Conversely, if $h \in \mathfrak{t} \cap L^{\mathrm{reg}}$, then $C_L(h) = \mathfrak{t}$, and such $h$ exists. That is, the maximal toral subalgebras of $L$ are exactly the $C_L(x)$ with $x \in L^{\mathrm{reg}}$.
:::

## 직관

근계는 극대 토랄 부분대수 $\mathfrak{t}$를 하나 고른 뒤에야 나옵니다. 다른 $\mathfrak{t}$를 고르면 다른 근계가 나올지도 모릅니다. 이 걱정을 없애려면 $\mathfrak{t}$를 고르지 않고 할 수 있는 말이 필요합니다. 정칙 원소가 그런 말입니다.

$\mathfrak{sl}_n(\mathbb{C})$에서 고윳값이 서로 다른 행렬 $A$를 생각해 봅시다. $A$와 교환하는 행렬은 $A$의 고유벡터들을 모두 고유벡터로 갖는 행렬뿐이고, 그 전체가 극대 토랄 부분대수입니다. 고윳값이 겹치면 교환하는 행렬이 더 많아집니다. 그러니 교환하는 것이 가장 적은 원소가 좋은 원소입니다. 다만 $\operatorname{ad}(x)$의 핵 대신 거듭제곱의 핵을 셉니다. 그래야 $x$의 멱영인 부분에 속지 않습니다.

정칙이 아닌 원소는 드뭅니다. 정칙 원소 하나의 가까이에서는 행렬식 하나가 $0$이 아니라는 조건만으로 정칙이 보장됩니다. 그래서 정칙 원소를 지나는 복소직선 위에서는 유한 개의 점만 빼고 모두 정칙입니다.

남은 일은 $\mathfrak{t}$의 차원이 정말로 가장 작은 퇴화도인지 보는 것입니다. $\mathfrak{t}$ 안에서만 보면 $\mathfrak{t}$ 밖에 더 작은 퇴화도를 갖는 원소가 있는지 알 수 없습니다. 그래서 $\mathfrak{t}$의 원소를 $\mathcal{E}(L)$의 자기동형으로 조금씩 움직입니다. 움직여 닿는 점들이 열린집합을 채우므로 그 안에 정칙 원소가 있고, 자기동형은 퇴화도를 바꾸지 않으므로 $\mathfrak{t}$ 안에도 정칙 원소가 있습니다.

## 증명

:::idea
$p$가 정칙이면 $\operatorname{ad}(p)^N$에서 계수만큼의 가역인 정사각행렬을 떼어 낼 수 있고, 그 행렬식이 $P$이다. $\mathfrak{t}$의 원소에 근 벡터의 지수를 차례로 쓰는 사상은 역함수 정리에 의해 열린집합을 채운다. 거기서 정칙인 점을 찾으면 $\dim \mathfrak{t}$가 계수와 같다는 것을 얻는다. 정칙 원소의 중심화는 추상 조르당 분해로 다룬다.
:::

:::hint
(2)의 (ii)에서는 $P$에 $x + S(y - x)$의 좌표를 대입하여 $S$의 다항식을 만든다. $S = 0$이나 $S = 1$에서 값이 $0$이 아니다.
:::

:::hint
(3)에서 $x_k \in L_{\beta_k}$이면 $\exp(\operatorname{ad}(tx_k))(h_0) = h_0 - t\beta_k(h_0)x_k$이다. $\beta_k(h_0) \ne 0$이므로 근 벡터의 방향으로 모두 움직일 수 있다.
:::

:::hint
(5)에서 $\operatorname{Ker} \operatorname{ad}(x)^N$은 $x$의 추상 조르당 분해의 $x_s$의 중심화와 같다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "조르당의 (n)"은 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]], "토랄의 (n)"은 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]], "지수의 (n)"은 [[automorphisms-from-nilpotent-elements|멱영원에서 나온 자기동형]]의 (n)이다. $L = \{0_L\}$이면 $\mathfrak{t} = L = L^{\mathrm{reg}}$이고 $r(L) = 0$, $\Phi = \emptyset$이므로 (1), (4), (5)가 성립한다. 이제 $N \ge 1$이라 하자.

*열린집합과 기저.* 다른 기저를 잡으면 두 좌표 사이의 변환은 $\mathbb{R}^{2N}$에서 $\mathbb{R}^{2N}$으로의 가역인 실선형사상이다. 선형사상은 연속이므로([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)) 이 변환과 그 역은 열린집합을 열린집합으로 옮긴다.

*좌표의 다항식.* $x = \sum_k z_kb_k$, $z_k = s_k + t_k\mathrm{i}$일 때 $z_1, \dots, z_N$의 복소 계수 다항식의 실수부와 허수부는 $s_1, t_1, \dots, s_N, t_N$의 실계수 다항식이다. 좌표 함수의 곱과 합과 상수배이므로 이 실함수들은 연속미분가능하고([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)) 연속이다. (가)

**1의 증명.** $\varphi \circ \operatorname{ad}(x) \circ \varphi^{-1} = \operatorname{ad}(\varphi(x))$이므로 $\operatorname{Ker} \operatorname{ad}(\varphi(x))^N = \varphi(\operatorname{Ker} \operatorname{ad}(x)^N)$이고, 두 공간의 차원은 같다. $h \in \mathfrak{t}$이면 $\operatorname{ad}(h)^N$은 분해의 (1)의 내부 직합에서 $\mathfrak{t}$를 $0_L$로 보내고 $L_\alpha$에서 $\alpha(h)^N$배이다. $L_\alpha$는 $1$차원이므로([[root-spaces-are-one-dimensional|근 공간은 1차원이다]]의 (1)) $\nu(h)$의 식을 얻는다. 마지막으로 $\Phi$는 실내적공간 $E = \operatorname{span}_{\mathbb{R}} \Phi$ 안의 근계이고 그 내적은 분해의 (5)의 $(\lambda, \mu)$이다([[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]]의 (3), (4)). [[base-of-a-root-system|근계의 밑]]의 (1)에 의해 모든 $\alpha \in \Phi$에서 $(\alpha, v) \ne 0$인 $v \in E$가 있다. $h = t_v$로 두면 분해의 (5)에 의해 $\alpha(h) = (\alpha, v) \ne 0$이다.

**2의 증명.** $r = r(L)$, $\rho = N - r$, $A = \operatorname{ad}(p)^N$이라 하자. 차원 정리([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i))에 의해 $\dim \operatorname{Ran} A = \rho$이다. $\rho = 0$이면 $r = N$이고 모든 $x$에서 $r \le \nu(x) \le N$이므로 모든 원소가 정칙이다. $P = 1$로 둔다. $\rho \ge 1$이라 하자. $\operatorname{Ran} A$의 기저 $Au_1, \dots, Au_\rho$를 잡고, 표준기저를 $u_1, \dots, u_\rho$로 보내는 선형사상을 $J : \mathbb{C}^\rho \to L$이라 하자. $Au_1, \dots, Au_\rho$를 $L$의 기저로 늘려, $Au_1, \dots, Au_\rho$를 $\mathbb{C}^\rho$의 표준기저로, 나머지를 $0$으로 보내는 선형사상을 $Q : L \to \mathbb{C}^\rho$라 하자. $Q \circ A \circ J$는 항등사상이다. $x$의 좌표가 $z_1, \dots, z_N$이면 $\operatorname{ad}(x) = \sum_k z_k\operatorname{ad}(b_k)$이므로, $Q \circ \operatorname{ad}(x)^N \circ J$의 표준기저에 관한 행렬의 성분은 $x$와 상관없는 $\mathbb{C}[X_1, \dots, X_N]$의 원소에 $z_1, \dots, z_N$을 대입한 값이다. 이 다항식들을 성분으로 하는 행렬의 [[determinant-over-a-commutative-ring|행렬식]]을 $P$라 하자. 대입은 환 준동형이므로 그 항목의 (4)에 의해
$$
P(x) = \det(Q \circ \operatorname{ad}(x)^N \circ J)
$$
이다. $P(p) = 1$이다. $P(x) \ne 0$이면 $Q \circ \operatorname{ad}(x)^N \circ J$는 가역이므로 $\operatorname{ad}(x)^N$의 상의 차원은 $\rho$ 이상이고, $\nu(x) \le N - \rho = r$이다. $\nu(x) \ge r$이므로 $x$는 정칙이다.

(i) $p \in L^{\mathrm{reg}}$마다 위의 $P$를 잡으면 $\{x \in L : P(x) \ne 0\}$은 $p$를 품고 $L^{\mathrm{reg}}$에 포함된다. 이 집합은 $P$의 실수부나 허수부가 $0$이 아닌 점의 집합이므로 (가)에 의해 열린집합이다. $L^{\mathrm{reg}}$의 모든 점이 $L^{\mathrm{reg}}$에 포함되는 열린집합에 들므로 $L^{\mathrm{reg}}$는 열린집합이다.

(ii) $x$나 $y$ 가운데 정칙인 것을 $p$라 하고 $P$를 잡는다. $P$의 부정원에 $x + S(y - x)$의 좌표를 대입하면 $G \in \mathbb{C}[S]$를 얻고, 모든 $s \in \mathbb{C}$에서 $G(s) = P(x + s(y - x))$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)). $p = x$이면 $G(0) \ne 0$이고 $p = y$이면 $G(1) \ne 0$이므로 $G \ne 0$이다. $G$의 근은 유한 개이고([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)), $G(s) \ne 0$이면 $x + s(y - x)$는 정칙이다.

**3의 증명.** $\Phi$의 원소를 $\beta_1, \dots, \beta_m$으로 늘어놓고 $0_L$이 아닌 $x_k \in L_{\beta_k}$와 $\mathfrak{t}$의 기저 $\eta_1, \dots, \eta_\ell$을 잡자. 근 공간은 $1$차원이므로 $x_1, \dots, x_m, \eta_1, \dots, \eta_\ell$은 $L$의 기저이고 $m + \ell = N$이다. $y \in \mathbb{C}^m$, $w \in \mathbb{C}^\ell$에 대하여
$$
\begin{aligned}
F(y, w) &= \exp(\operatorname{ad}(y_1x_1)) \circ \cdots \\
&\quad \circ \exp(\operatorname{ad}(y_mx_m)) \\
&\quad (h_0 + w_1\eta_1 + \cdots + w_\ell\eta_\ell)
\end{aligned}
$$
로 정한다. $y_kx_k \in L_{\beta_k}$이므로 지수의 (3)에 의해 $F(y, w)$는 $g \in \mathcal{E}(L)$, $h \in \mathfrak{t}$에 대한 $g(h)$ 꼴이다. $F(0, 0) = h_0$이다. $\operatorname{ad}(y_kx_k)^j = y_k^j\operatorname{ad}(x_k)^j$이고 지수는 유한합이므로, $F(y, w)$의 좌표는 $y_1, \dots, y_m, w_1, \dots, w_\ell$의 복소 계수 다항식이다. 복소수 하나를 실수 두 개로 보아 $F$를 $\mathbb{R}^{2N}$에서 $\mathbb{R}^{2N}$으로의 사상으로 읽으면, (가)와 [[continuously-differentiable-map|연속미분가능한 사상]]의 (2)에 의해 $F$는 연속미분가능하다.

$0$에서의 전미분을 구하자. $v = (y, w)$를 고정하고 $t \in \mathbb{R}$라 하자. 지수의 (3)에 의해 $\operatorname{ad}(ty_kx_k)(h_0) = -t\beta_k(h_0)y_kx_k$이고, 나머지 항은 모두 $t^2$으로 묶이므로
$$
\begin{aligned}
F(tv) &= h_0 + tTv + t^2R_v(t), \\
Tv &= \sum_{j=1}^{\ell} w_j\eta_j - \sum_{k=1}^{m} \beta_k(h_0)y_kx_k
\end{aligned}
$$
이다. $R_v(t)$의 좌표는 $t$의 다항식이므로 $|t| \le 1$에서 유계이다. $DF(0)$은 미분 조건을 만족하므로, 모든 양수 $\varepsilon$에 대하여 $0$에 가까운 모든 양수 $t$에서
$$
\begin{aligned}
&\lVert t(Tv - DF(0)v) + t^2R_v(t) \rVert \\
&\le \varepsilon t\lVert v \rVert
\end{aligned}
$$
이다. $t$로 나누고 $t$를 $0$으로 보내면 $\lVert Tv - DF(0)v \rVert \le \varepsilon\lVert v \rVert$이다. $\varepsilon$은 임의의 양수이므로 $DF(0)v = Tv$이다. $\beta_k(h_0) \ne 0$이므로 $T$는 $\mathbb{C}^N$의 표준기저를 $L$의 기저로 보낸다. 따라서 $DF(0) = T$는 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $0$을 품는 열린집합 $V$가 있어 $W = F(V)$는 열린집합이다. $h_0 = F(0, 0) \in W$이고 $W$의 모든 원소는 $g(h)$ 꼴이다.

**4의 증명.** (1)에 의해 모든 $\alpha \in \Phi$에서 $\alpha(h_0) \ne 0$인 $h_0 \in \mathfrak{t}$를 잡고, (3)의 $W$를 잡자. 정칙 원소 $p$도 하나 잡는다. $W$는 $h_0$을 품는 열린집합이므로 $0$에 충분히 가까운 모든 양수 $s$에서 $h_0 + s(p - h_0) \in W$이다. (2)의 (ii)에 의해 이 가운데 유한 개를 뺀 $s$에서 $h_0 + s(p - h_0)$은 정칙이다. 따라서 정칙인 $z \in W$가 있고, $z = g(h)$, $g \in \mathcal{E}(L)$, $h \in \mathfrak{t}$이다. (1)에 의해
$$
\begin{aligned}
r(L) &= \nu(z) = \nu(h) \\
&\ge \dim \mathfrak{t} = \nu(h_0) \ge r(L)
\end{aligned}
$$
이므로 $\dim \mathfrak{t} = r(L)$이다. 그러면 $h \in \mathfrak{t}$가 정칙인 것은 정확히 $\nu(h) = \dim \mathfrak{t}$일 때, 곧 $\alpha(h) = 0$인 $\alpha \in \Phi$가 없을 때이다.

**5의 증명.** $x \in L^{\mathrm{reg}}$이고 $x = x_s + x_n$이 추상 조르당 분해라 하자. 조르당의 (3)에 의해 $\operatorname{ad}(x_s)$는 $\operatorname{ad}(x)$의 대각화 가능 부분이므로 [[jordan-chevalley-decomposition-over-c|복소 선형사상의 조르당–슈발레 분해]]의 (3)의 (ii)에 의해
$$
\operatorname{Ker} \operatorname{ad}(x)^N = \operatorname{Ker} \operatorname{ad}(x_s) = C_L(x_s)
$$
이고 $\dim C_L(x_s) = \nu(x) = r(L)$이다. 토랄의 (1)과 (4)에 의해 $x_s \in \mathfrak{t}_1$인 $L$의 극대 토랄 부분대수 $\mathfrak{t}_1$이 있다. $\mathfrak{t}_1$은 가환이므로 $\mathfrak{t}_1 \subseteq C_L(x_s)$이고, (4)에 의해 두 공간의 차원은 $r(L)$로 같으므로 $C_L(x_s) = \mathfrak{t}_1$이다. $[x_s, x_n] = 0_L$이므로 $x_n \in \mathfrak{t}_1$이고 $x_n$은 ad-대각화 가능이다. $x_n$은 ad-멱영이기도 하므로 조르당의 (4)의 (ii)에 의해 $x_n = 0_L$이다. 따라서 $x = x_s$는 ad-대각화 가능이고 $C_L(x) = \mathfrak{t}_1$이다.

$h \in \mathfrak{t} \cap L^{\mathrm{reg}}$이면 방금 보인 것에 의해 $C_L(h)$는 극대 토랄 부분대수이고, $\mathfrak{t}$는 가환이므로 $\mathfrak{t} \subseteq C_L(h)$이다. $\mathfrak{t}$는 극대이므로 $C_L(h) = \mathfrak{t}$이다. 이런 $h$가 있다는 것은 (1)의 마지막 문장과 (4)이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_2(\mathbb{C})$의 정칙 원소]
$x = \begin{pmatrix} a & b \\ c & -a \end{pmatrix}$라 합시다. $\operatorname{ad}(x)$의 고윳값은 $0$, $2\mu$, $-2\mu$이고 $\mu^2 = a^2 + bc$입니다. $a^2 + bc \ne 0$이면 $\nu(x) = 1$이고, $a^2 + bc = 0$이면 $x$가 멱영행렬이어서 $\nu(x) = 3$입니다. 그러므로 계수는 $1$이고
$$
L^{\mathrm{reg}} = \{x : a^2 + bc \ne 0\}
$$
입니다. 정칙이 아닌 원소는 다항식 하나의 영점입니다.
:::

:::example[$\mathfrak{sl}_n(\mathbb{C})$의 대각행렬]
$n \ge 2$이고 $h = \operatorname{diag}(a_1, \dots, a_n)$, $a_1 + \cdots + a_n = 0$이라 합시다. 근 $\varepsilon_i - \varepsilon_j$의 값은 $a_i - a_j$이므로([[root-system-of-sl-n|slₙ(ℂ)의 근계]]) $h$가 정칙인 것은 정확히 $a_1, \dots, a_n$이 서로 다를 때입니다. $n = 3$일 때 $\operatorname{diag}(1, 1, -2)$의 퇴화도는 $2 + 2 = 4$이고, $\operatorname{diag}(1, 0, -1)$의 퇴화도는 $2$입니다. $\mathfrak{sl}_3(\mathbb{C})$의 계수는 $2$입니다.
:::

:::counterexample[중심화의 차원이 가장 작아도 정칙이 아닐 수 있다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $e = E_{1,2}$의 중심화는 $\operatorname{span}_{\mathbb{C}}(e)$로 $1$차원이고, 이것은 정칙 원소의 중심화의 차원과 같습니다. 그러나 $\operatorname{ad}(e)^3 = o$이므로 $\nu(e) = 3$이고 $e$는 정칙이 아닙니다. 중심화 $\operatorname{span}_{\mathbb{C}}(e)$는 극대 토랄 부분대수도 아닙니다. 퇴화도를 $\operatorname{ad}(x)$의 핵이 아니라 $N$제곱의 핵으로 정한 까닭입니다.
:::

:::counterexample[ad-대각화 가능이라고 정칙인 것은 아니다]
$L \ne \{0_L\}$이면 $0_L$은 ad-대각화 가능이지만 $\nu(0_L) = N$이고, $L$에는 근이 있으므로 $r(L) < N$입니다. $0_L$이 아닌 예로는 $\mathfrak{sl}_3(\mathbb{C})$의 $\operatorname{diag}(1, 1, -2)$가 있습니다. 이 행렬의 중심화는 $4$차원이고 가환이 아닙니다.
:::

## 확인 질문

:::check[(4)의 증명에서 $\mathcal{E}(L)$의 자기동형을 쓰지 않고 $\mathfrak{t}$ 안에서만 보면 무엇을 알 수 없는가?]
$\mathfrak{t}$ 안의 퇴화도의 최솟값이 $\dim \mathfrak{t}$라는 것까지는 압니다. $\mathfrak{t}$ 밖에 퇴화도가 더 작은 원소가 있는지는 모릅니다. (3)이 정칙 원소 하나를 자기동형으로 $\mathfrak{t}$ 안으로 옮겨 주므로 두 최솟값이 같다는 것을 압니다.
:::

:::check[$x \in L^{\mathrm{reg}}$를 품는 극대 토랄 부분대수는 몇 개인가?]
하나입니다. $x \in \mathfrak{t}$이면 (5)에 의해 $\mathfrak{t} = C_L(x)$이기 때문입니다. 정칙이 아니면 여럿일 수 있습니다. $L \ne \{0_L\}$일 때 $0_L$은 모든 극대 토랄 부분대수에 듭니다.
:::
