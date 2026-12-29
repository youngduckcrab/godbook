---
written_by: Claude
status: reviewed
sources:
  - ref: vendramin-blurbs
    loc: "The Fitting subgroup and Baer's theorem 의 연습문제 xca:Fitting_char 다음의 연습문제, fitting.tex:124–127 — 문제 'Dₙ의 피팅 부분군'과 같은 종류(출처는 S₄의 피팅 부분군을 구하게 하고, 이 문제는 이면체군 전체에서 구한다)"
added: 2026-12-29
---

:::exercise[ℤ₉ × ℤ₃의 극대 부분군과 생성하는 순서쌍]
$G = \mathbb{Z}_9 \times \mathbb{Z}_3$을 덧셈 표기로 쓰자.

1. $\operatorname{Frat}(G)$의 원소를 모두 적고, $G/\operatorname{Frat}(G)$의 $\mathbb{Z}_3$ 위의 차원을 구하라.
2. $G$의 극대 부분군을 모두 구하라.
3. $\{x, y\}$가 $G$를 생성하는 순서쌍 $(x, y) \in G \times G$는 모두 몇 개인가?
:::

:::solution
$|G| = 27 = 3^3$이므로 $G$는 $3$-군이다.

1. $G$는 아벨군이므로 교환자는 항등원뿐이다. [[burnside-basis-theorem|번사이드 기저 정리]]의 (1)에 의해 $\operatorname{Frat}(G)$는 $3 \cdot ([a], [b]) = ([3a], [0])$ 꼴의 원소들이 생성하는 부분군이고, 이 원소 전체
   $$
   \begin{aligned}
   \Phi = \{&([0], [0]), ([3], [0]), \\
   &([6], [0])\}
   \end{aligned}
   $$
   은 이미 부분군이므로 $\operatorname{Frat}(G) = \Phi$이다. $|G/\Phi| = 27/3 = 9 = 3^2$이므로 차원은 $d = 2$이다.

2. [[maximal-subgroups-of-p-groups|p-군의 극대 부분군의 개수]]의 (2)에 의해 극대 부분군의 개수 $N$은 $2N = 3^2 - 1 = 8$, 곧 $N = 4$이다. 다음 네 부분군을 보자.
   $$
   \begin{gathered}
   M_0 = \langle ([1], [0]) \rangle, \\
   M_1 = \langle ([1], [1]) \rangle, \\
   M_2 = \langle ([1], [2]) \rangle, \\
   M_3 = \{([3a], [b]) : a, b \in \mathbb{Z}\}
   \end{gathered}
   $$
   $([1], [b])$의 $k$배의 첫째 성분은 $[k]$이므로 위수는 $9$의 배수이고, $9$배는 항등원이므로 위수는 $9$이다. 따라서 $M_0$, $M_1$, $M_2$는 원소가 $9$개이다. $M_3$은 $\langle [3] \rangle \times \mathbb{Z}_3$이므로 원소가 $3 \cdot 3 = 9$개인 부분군이다. 넷 다 지표가 $3$이므로 $p$-군의 극대 부분군의 개수의 (1)에 의해 극대 부분군이다. $M_0$, $M_1$, $M_2$에서 첫째 성분이 $[1]$인 원소는 차례로 $([1], [0])$, $([1], [1])$, $([1], [2])$ 하나씩이고, $M_3$에는 첫째 성분이 $[1]$인 원소가 없다. 따라서 넷은 서로 다르고, 이것이 극대 부분군 전체이다.

3. $\pi : G \to V = G/\Phi$가 표준 준동형이라 하자. 번사이드 기저 정리의 (3)에 의해 $\{x, y\}$가 $G$를 생성하는 것은 정확히 $\pi(x), \pi(y)$가 $V$를 생성할 때이다. $V$는 $2$차원이므로 [[dimension-over-a-field|체 위의 차원]]에 의해 이것은 $\pi(x), \pi(y)$가 일차독립이라는 것과 같다. [[order-of-general-linear-group-over-a-finite-field|유한체 위의 일반선형군의 원소의 개수]]의 (1)에 의해 $V$의 일차독립인 길이 $2$인 열은 $(3^2 - 1)(3^2 - 3) = 48$개이다. $V$의 각 원소는 $\Phi$의 잉여류이므로 $\pi$로 그 원소에 가는 $G$의 원소가 $3$개씩 있다. 따라서 순서쌍은
   $$
   48 \cdot 3 \cdot 3 = 432
   $$
   개이다.
:::

:::exercise[Dₙ의 피팅 부분군]
$n \ge 3$이고 $D_n$과 $r$이 [[dihedral-group|이면체군]]의 것이라 하자.

1. $n = 2^k$인 자연수 $k$가 있으면 $\operatorname{Fit}(D_n) = D_n$이고, 그런 $k$가 없으면 $\operatorname{Fit}(D_n) = \langle r \rangle$임을 보여라.
2. $n = 2^k$인 자연수 $k$가 없을 때, $\operatorname{Fit}(D_n)$의 $\operatorname{Frat}(D_n)$에 대한 몫군의 원소의 개수가 $n$을 나누는 서로 다른 소수를 한 번씩 모두 곱한 수임을 보여라.
:::

:::solution
1. $n = 2^k$이면 [[nilpotent-group-examples|멱영군의 예]]의 (1)에 의해 $D_n$은 멱영군이고, [[fitting-subgroup|피팅 부분군]]의 (2)의 (iii)에 의해 $\operatorname{Fit}(D_n) = D_n$이다.

   그런 $k$가 없다고 하자. 이면체군의 (4)에 의해 $\langle r \rangle$은 원소가 $n$개인 부분군이고, (5)에 의해 $sr^js^{-1} = r^{-j}$이므로 정규부분군이다. $\langle r \rangle$은 아벨군이므로 [[nilpotent-group|멱영군]]의 (3)에 의해 멱영군이고, 피팅 부분군의 (2)의 (ii)에 의해 $\langle r \rangle \subseteq \operatorname{Fit}(D_n)$이다. $|D_n| = 2n$이므로 [[lagrange-theorem|라그랑주 정리]]의 (3)에 의해 $[D_n : \operatorname{Fit}(D_n)] \cdot [\operatorname{Fit}(D_n) : \langle r \rangle] = 2$이다. 따라서 $\operatorname{Fit}(D_n)$은 $\langle r \rangle$이거나 $D_n$이다. $D_n$이면 피팅 부분군의 (2)의 (iii)에 의해 $D_n$이 멱영군인데, 이것은 멱영군의 예의 (1)에 어긋난다. 그러므로 $\operatorname{Fit}(D_n) = \langle r \rangle$이다.

2. $m$을 $n$을 나누는 서로 다른 소수를 한 번씩 모두 곱한 수라 하자. [[frattini-subgroup-examples|프라티니 부분군의 예]]의 (2)에 의해 $n = m \cdot |\operatorname{Frat}(D_n)|$이다. 피팅 부분군의 (3)에 의해 $\operatorname{Frat}(D_n) \subseteq \operatorname{Fit}(D_n)$이고, [[frattini-subgroup|프라티니 부분군]]의 (1)에 의해 $\operatorname{Frat}(D_n)$은 정규부분군이므로 몫군이 있다. 1에 의해 $|\operatorname{Fit}(D_n)| = n$이므로 [[quotient-group|몫군]]의 (5)에 의해 몫군의 원소는 $m$개이다. 예를 들어 $n = 12$이면 $\operatorname{Fit}(D_{12})$는 원소가 $12$개, $\operatorname{Frat}(D_{12})$는 $2$개, 몫군은 $6$개이다.
:::

:::exercise[두 유한군의 직곱의 프라티니 부분군]
$G$와 $H$가 유한군이고 $e$, $e'$이 각각 그 항등원이라 하자. $|G|$와 $|H|$가 서로소라고 가정하지 않는다.

1. $M$이 $G$의 극대 부분군이면 $M \times H$가 $G \times H$의 극대 부분군임을 보여라.
2. $\operatorname{Frat}(G \times H) = \operatorname{Frat}(G) \times \operatorname{Frat}(H)$임을 보여라.
3. $\operatorname{Frat}(\mathbb{Z}_4 \times \mathbb{Z}_2)$의 원소를 모두 적어라.
:::

:::solution
1. [[external-direct-product|두 군의 직곱]]의 (8)에 의해 $M \times H$는 $G \times H$의 부분군이고, $M \ne G$이므로 $M \times H \ne G \times H$이다. $K$가 $M \times H \subseteq K$인 $G \times H$의 부분군이라 하고 $L = \{g \in G : (g, e') \in K\}$라 하자. $L$은 $M \subseteq L$인 $G$의 부분군이다. $\{e\} \times H \subseteq K$이므로 $(g, h) = (g, e')(e, h)$가 $K$에 속하는 것은 정확히 $(g, e') \in K$일 때이고, 따라서 $K = L \times H$이다. $M$이 극대 부분군이므로 $L = M$이거나 $L = G$이고, $K = M \times H$이거나 $K = G \times H$이다. 그러므로 $M \times H$는 극대 부분군이다.

2. *$\subseteq$.* $(g, h) \in \operatorname{Frat}(G \times H)$라 하자. $G$의 모든 극대 부분군 $M$에서 1에 의해 $(g, h) \in M \times H$이므로 $g \in M$이다. 따라서 $g \in \operatorname{Frat}(G)$이다($G$에 극대 부분군이 없으면 $\operatorname{Frat}(G) = G$이므로 이때도 그렇다). 두 성분의 구실을 바꾸면 $h \in \operatorname{Frat}(H)$이다.

   *$\supseteq$.* 두 군의 직곱의 (4)에 의해 $G \times \{e'\}$은 $G \times H$의 정규부분군이고, $g$에 $(g, e')$을 대응시키는 함수는 $G$에서 $G \times \{e'\}$으로의 동형사상이다. [[frattini-subgroup|프라티니 부분군]]의 (1)과 (5)에 의해
   $$
   \begin{aligned}
   &\operatorname{Frat}(G) \times \{e'\} \\
   &\quad = \operatorname{Frat}(G \times \{e'\}) \\
   &\quad \subseteq \operatorname{Frat}(G \times H)
   \end{aligned}
   $$
   이다. 같은 방법으로 $\{e\} \times \operatorname{Frat}(H) \subseteq \operatorname{Frat}(G \times H)$이다. $g \in \operatorname{Frat}(G)$, $h \in \operatorname{Frat}(H)$이면 $(g, h) = (g, e')(e, h)$도 부분군 $\operatorname{Frat}(G \times H)$에 속한다. $G$와 $H$가 유한군이라는 가정은 프라티니 부분군의 (5)를 쓰는 이곳에서만 쓰였다.

3. [[frattini-subgroup-examples|프라티니 부분군의 예]]의 (1)에 의해 $\operatorname{Frat}(\mathbb{Z}_4) = \{[0], [2]\}$이고 $\operatorname{Frat}(\mathbb{Z}_2) = \{[0]\}$이다. 2에 의해 $\operatorname{Frat}(\mathbb{Z}_4 \times \mathbb{Z}_2) = \{([0], [0]), ([2], [0])\}$이다.
:::

:::exercise[교환자 부분군과 중심에 함께 속하는 원소]
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. $G$는 무한군이어도 되고 멱영군이 아니어도 된다.

1. $\langle \operatorname{Comm}(G) \rangle \cap Z(G) \subseteq \operatorname{Frat}(G)$임을 보여라.
2. $Z(G) \subseteq \operatorname{Frat}(G)$가 성립하지 않는 유한군과, $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Frat}(G)$가 성립하지 않는 유한군의 예를 하나씩 들어라.
:::

:::solution
1. $z \in \langle \operatorname{Comm}(G) \rangle \cap Z(G)$이고 $M$이 $G$의 극대 부분군이라 하자. $z \in M$임을 보이면 [[frattini-subgroup|프라티니 부분군]]의 정의에 의해 끝난다. $z \notin M$이라 하자.

   $z$의 거듭제곱은 $G$의 모든 원소와 교환되므로 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (5)에 의해 $M\langle z \rangle$는 부분군이고, $M \subseteq M\langle z \rangle$이며 $z \in M\langle z \rangle$이다. $M$이 [[maximal-subgroup|극대 부분군]]이므로 $M\langle z \rangle = G$이다. 곧 $G$의 두 원소는 $a = m z^k$, $b = m' z^l$($m, m' \in M$이고 $k$, $l$은 정수)로 쓸 수 있고, $z$의 거듭제곱은 어디로든 옮길 수 있으므로
   $$
   \begin{aligned}
   &aba^{-1}b^{-1} \\
   &\quad = mm'm^{-1}m'^{-1}\,z^{k + l - k - l} \\
   &\quad = mm'm^{-1}m'^{-1} \in M
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Comm}(G) \subseteq M$이고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq M$이다. 그러면 $z \in M$이 되어 어긋난다.

2. *중심.* $\mathbb{Z}_2$는 아벨군이므로 중심이 $\mathbb{Z}_2$이다. [[frattini-subgroup-examples|프라티니 부분군의 예]]의 (1)에 의해 $\operatorname{Frat}(\mathbb{Z}_2) = \{[0]\}$이므로 $Z(\mathbb{Z}_2) \nsubseteq \operatorname{Frat}(\mathbb{Z}_2)$이다.

   *교환자 부분군.* $S_3$은 아벨군이 아니므로 [[commutator-subgroup|교환자 부분군]]의 (4)에 의해 $\langle \operatorname{Comm}(S_3) \rangle$는 자명하지 않다. 프라티니 부분군의 예의 (3)에 의해 $\operatorname{Frat}(S_3)$은 자명하므로 $\langle \operatorname{Comm}(S_3) \rangle \nsubseteq \operatorname{Frat}(S_3)$이다.
:::

:::exercise[아벨군인 극소 정규부분군의 여부분군]
$G$가 유한군이고 $N$이 $G$의 [[minimal-normal-subgroup|극소 정규부분군]]이며 아벨군이라 하자.

1. $N$의 여부분군이 $G$에 있는 것은 정확히 $N \nsubseteq \operatorname{Frat}(G)$일 때임을 보여라.
2. $N \nsubseteq \operatorname{Frat}(G)$일 때 $N$의 여부분군은 모두 $G$의 극대 부분군임을 보여라.
:::

:::solution
$e$를 $G$의 항등원이라 하자. 여부분군은 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 것이다.

1. *여부분군이 있으면.* $H$가 $N$의 여부분군이라 하자. $N \ne \{e\}$이고 $|G| = |N| \cdot |H|$이므로 $H \ne G$이다. $N \subseteq \operatorname{Frat}(G)$라면 $G = NH = HN \subseteq H\operatorname{Frat}(G)$이므로 [[frattini-subgroup|프라티니 부분군]]의 (2)에 의해 $H = G$가 되어 어긋난다. 따라서 $N \nsubseteq \operatorname{Frat}(G)$이다.

   *$N \nsubseteq \operatorname{Frat}(G)$이면.* $N \nsubseteq M$인 $G$의 극대 부분군 $M$이 있다. $NM$은 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)에 의해 $M$을 품는 부분군이고 $M$과 다르므로 $NM = G$이다. $N \cap M$이 $G$의 정규부분군임을 보이자. $x \in N \cap M$이라 하자. $m \in M$이면 $N$이 정규부분군이므로 $mxm^{-1} \in N \cap M$이고, $n \in N$이면 $N$이 아벨군이므로 $nxn^{-1} = x$이다. $G$의 원소는 $nm$ 꼴이고 $(nm)x(nm)^{-1} = n(mxm^{-1})n^{-1} = mxm^{-1} \in N \cap M$이다. 따라서 $N \cap M$은 $N$에 들어 있는 $G$의 정규부분군이고, $N \nsubseteq M$이므로 $N$과 다르다. $N$이 극소 정규부분군이므로 $N \cap M = \{e\}$이다. 그러므로 $M$은 $N$의 여부분군이다.

2. $H$가 $N$의 여부분군이라 하자. 1에서처럼 $H \ne G$이다. $L$이 $H \subseteq L$인 $G$의 부분군이라 하자. $NL \supseteq NH = G$이고, 1에서 $M$에 대해 한 논법은 $NM = G$만 썼으므로 $L$에도 통하여 $N \cap L$은 $G$의 정규부분군이다. $N$이 극소 정규부분군이므로 $N \cap L = N$이거나 $N \cap L = \{e\}$이다. $N \cap L = N$이면 $L \supseteq NH = G$이므로 $L = G$이다. $N \cap L = \{e\}$이면 $L$도 $N$의 여부분군이므로 여부분군과 내부 반직곱의 (4)의 (i)에 의해 $|L| = [G : N] = |H|$이고, $H \subseteq L$이므로 $L = H$이다. 따라서 $H$는 극대 부분군이다.
:::

:::exercise[프라티니 부분군으로 나눈 몫군의 피팅 부분군]
$G$가 유한군이라 하자.

1. $\operatorname{Fit}(G/\operatorname{Frat}(G)) = \operatorname{Fit}(G)/\operatorname{Frat}(G)$임을 보여라.
2. $\operatorname{Frat}(G)$를 $K \subseteq \operatorname{Fit}(G)$인 다른 정규부분군 $K$로 바꾸면 이 등식이 깨질 수 있음을 보여라.
:::

:::solution
1. $\Phi = \operatorname{Frat}(G)$라 하고 $\pi : G \to G/\Phi$가 [[canonical-homomorphism|표준 준동형]]이라 하자. [[fitting-subgroup|피팅 부분군]]의 (3)에 의해 $\Phi \subseteq \operatorname{Fit}(G)$이므로 $\operatorname{Fit}(G)/\Phi = \pi(\operatorname{Fit}(G))$이다.

   *$\supseteq$.* 피팅 부분군의 (2)의 (i)에 의해 $\operatorname{Fit}(G)$는 멱영군이고 $G$의 정규부분군이다. [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (1)에 의해 $\pi(\operatorname{Fit}(G))$는 멱영군이고, [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (5)에 의해 $G/\Phi$의 정규부분군이다. 피팅 부분군의 (2)의 (ii)를 군 $G/\Phi$에 쓰면 $\pi(\operatorname{Fit}(G)) \subseteq \operatorname{Fit}(G/\Phi)$이다.

   *$\subseteq$.* 몫군의 부분군의 (3)과 (5)에 의해 $\Phi \subseteq L$이고 $L/\Phi = \operatorname{Fit}(G/\Phi)$인 $G$의 정규부분군 $L$이 있다. $L/\Phi$는 멱영군이므로 [[nilpotency-of-frattini-subgroup|프라티니 부분군과 멱영성]]의 (2)에 의해 $L$은 멱영군이다. 피팅 부분군의 (2)의 (ii)에 의해 $L \subseteq \operatorname{Fit}(G)$이고, 따라서 $\operatorname{Fit}(G/\Phi) = L/\Phi \subseteq \operatorname{Fit}(G)/\Phi$이다.

2. $n \ge 3$이고 $n$이 $2$의 거듭제곱이 아닐 때 $G = D_n$, $K = \langle r \rangle$이라 하자. 문제 'Dₙ의 피팅 부분군'의 1에 의해 $\operatorname{Fit}(D_n) = K$이므로 $\operatorname{Fit}(D_n)/K$는 원소가 하나이다. 그런데 $D_n/K$는 원소가 $2$개인 군이므로 아벨군이고, [[nilpotent-group|멱영군]]의 (3)과 피팅 부분군의 (2)의 (iii)에 의해 $\operatorname{Fit}(D_n/K) = D_n/K$는 원소가 $2$개이다. 따라서 두 부분군은 다르다. 1의 증명에서 이 예에 통하지 않는 곳은 $L/K$가 멱영군이면 $L$도 멱영군이라고 한 곳이다. 여기서 $L = D_n$은 멱영군이 아니다.
:::

:::exercise[p-군의 자기동형의 개수를 가두는 수]
$p$가 소수이고 $G$가 $|G| = p^n$, $n \ge 1$인 군이라 하자. $\Phi = \operatorname{Frat}(G)$, $V = G/\Phi$라 하고, [[burnside-basis-theorem|번사이드 기저 정리]]에서처럼 $|V| = p^d$라 하자. $\varphi \in \operatorname{Aut}(G)$ 가운데 모든 $x \in G$에서 $\varphi(x)\Phi = x\Phi$인 것 전체를 $K$라 하자.

1. $K$가 $\operatorname{Aut}(G)$의 정규부분군이고 $|\operatorname{Aut}(G)/K|$가 $|GL_d(\mathbb{Z}_p)|$를 나눔을 보여라.
2. $\{x_1, \dots, x_d\}$가 $G$를 생성하도록 $x_1, \dots, x_d \in G$를 잡고, 집합 $T = x_1\Phi \times \cdots \times x_d\Phi$를 생각하자. $K$가 $T$에 $\varphi \cdot (y_1, \dots, y_d) = (\varphi(y_1), \dots, \varphi(y_d))$로 작용하고 모든 안정자가 자명함을 보여라.
3. $|\operatorname{Aut}(G)|$가 $p^{d(n - d)} \cdot |GL_d(\mathbb{Z}_p)|$를 나눔을 보여라.
4. $|\operatorname{Aut}(Q_8)|$이 $24$를 나눔을 보여라.
:::

:::solution
$G \ne \{e\}$이므로 [[maximal-subgroups-of-p-groups|p-군의 극대 부분군의 개수]]에서처럼 $d \ge 1$이다. $|\Phi| = p^{n - d}$이다.

1. [[frattini-subgroup|프라티니 부분군]]의 (1)에 의해 $\Phi$는 $G$의 특성부분군이다. $\varphi \in \operatorname{Aut}(G)$이면 $\varphi(\Phi) = \Phi$이므로 $x\Phi = y\Phi$일 때 $\varphi(x)\Phi = \varphi(y)\Phi$이다. 따라서 $\overline{\varphi}(x\Phi) = \varphi(x)\Phi$인 함수 $\overline{\varphi} : V \to V$가 있고, 이것은 준동형이다. $\overline{\varphi\psi} = \overline{\varphi} \circ \overline{\psi}$이고 $\overline{i_G} = i_V$이므로 $\overline{\varphi}$는 역함수 $\overline{\varphi^{-1}}$을 갖는 $V$의 자기동형이고, $\varphi$에 $\overline{\varphi}$를 대응시키는 함수 $\rho : \operatorname{Aut}(G) \to \operatorname{Aut}(V)$는 준동형이다. $K$는 $\rho$의 핵이므로 [[normal-subgroup|정규부분군]]의 (4)에 의해 정규부분군이다.

   [[first-isomorphism-theorem|제1 동형 정리]]에 의해 $\operatorname{Aut}(G)/K$는 $\operatorname{Aut}(V)$의 부분군 $\rho(\operatorname{Aut}(G))$와 동형이다. 번사이드 기저 정리의 (2)에 의해 $V$는 원소가 $p^d$개인 기본 아벨 $p$-군이므로 [[elementary-abelian-group|기본 아벨군]]의 (4)에 의해 $\operatorname{Aut}(V) \cong GL_d(\mathbb{Z}_p)$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|\operatorname{Aut}(G)/K|$는 $|GL_d(\mathbb{Z}_p)|$를 나눈다.

2. 번사이드 기저 정리의 (4)에 의해 원소가 $d$개인 생성 집합이 있으므로 이런 $x_1, \dots, x_d$가 있다. $\varphi \in K$이고 $y_i \in x_i\Phi$이면 $\varphi(y_i)\Phi = y_i\Phi = x_i\Phi$이므로 $\varphi(y_i) \in x_i\Phi$이다. 따라서 식이 정하는 값은 $T$에 들고, 작용의 두 조건은 자기동형의 합성에서 나온다.

   $(y_1, \dots, y_d) \in T$라 하자. $y_i\Phi = x_i\Phi$이므로 $V$ 안에서 $y_1\Phi, \dots, y_d\Phi$는 $x_1\Phi, \dots, x_d\Phi$와 같은 열이고 $V$를 생성한다. 번사이드 기저 정리의 (3)에 의해 $\{y_1, \dots, y_d\}$는 $G$를 생성한다. $\varphi \in K$가 $(y_1, \dots, y_d)$를 고정하면 $\varphi$와 $i_G$는 생성 집합 $\{y_1, \dots, y_d\}$에서 값이 같으므로 [[automorphism-group-of-a-group|군의 자기동형군]]의 (6)에 의해 $\varphi = i_G$이다. 곧 안정자는 $\{i_G\}$이다.

3. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)과 2에 의해 $T$의 모든 궤도는 원소가 $|K|$개이다. 궤도 전체는 $T$의 분할이므로 $|K|$는 $|T| = |\Phi|^d = p^{d(n - d)}$를 나눈다. $|\operatorname{Aut}(G)| = |\operatorname{Aut}(G)/K| \cdot |K|$이므로 1과 합치면 $|\operatorname{Aut}(G)|$는 $|GL_d(\mathbb{Z}_p)| \cdot p^{d(n - d)}$를 나눈다.

4. [[frattini-subgroup-examples|프라티니 부분군의 예]]의 (5)에 의해 $\operatorname{Frat}(Q_8)$은 원소가 $2$개이므로 $p = 2$, $n = 3$, $d = 2$이다. [[order-of-general-linear-group-over-a-finite-field|유한체 위의 일반선형군의 원소의 개수]]의 (2)에 의해 $|GL_2(\mathbb{Z}_2)| = (4 - 1)(4 - 2) = 6$이고, 3에 의해 $|\operatorname{Aut}(Q_8)|$은 $2^{2 \cdot 1} \cdot 6 = 24$를 나눈다.
:::
