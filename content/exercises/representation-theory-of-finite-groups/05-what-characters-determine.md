---
written_by: Claude
status: reviewed
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.3절 Characters of Direct Product, Exercise 12.19 (p.62) — 문제 'ℤ₄ 의 표현의 지표 펴기'의 기약 지표 전체를 정하는 부분과 같은 종류(아벨군의 지표표). 출처는 원소가 25개 이하인 아벨군 전체의 지표표를 구하게 하고, 이 문제는 ℤ₄ 의 지표표로 주어진 함수가 표현의 지표인지 판정한다"
added: 2026-12-15
---

:::exercise[ℤ₄ 의 표현의 지표 펴기]
$G = \mathbb{Z}_4$이고, 정수 $k$마다 $\lambda_k : \mathbb{Z}_4 \to \mathbb{C}^{\times}$는 모든 정수 $j$에서 $\lambda_k([j]) = \omega_4^{jk}$인 함수이다.

1. $\operatorname{Irr}(\mathbb{Z}_4) = \{\lambda_0, \lambda_1, \lambda_2, \lambda_3\}$이고 이 넷이 서로 다름을 보이고, 각 $\lambda_k$의 $[0], [1], [2], [3]$에서의 값을 구하라.
2. $(V, \rho)$가 $\mathbb{Z}_4$의 표현이고 $\chi_V$의 $[0], [1], [2], [3]$에서의 값이 차례로 $3, -1, 3, -1$이라 하자. $k = 0, 1, 2, 3$마다 $\langle \chi_V, \lambda_k \rangle_{\mathbb{Z}_4}$를 구하고, $\chi_V$를 기약 지표의 일차결합으로 나타내라. 또 $\langle \chi_V, \chi_V \rangle_{\mathbb{Z}_4}$를 구하고 $(V, \rho)$가 기약 표현인지 판정하라.
3. $[0], [1], [2], [3]$에서의 값이 차례로 $2, 1, 0, 1$인 함수 $f \in \mathbb{C}^{\mathbb{Z}_4}$는 $\mathbb{Z}_4$의 어떤 표현의 지표도 아님을 보여라.
:::

:::solution
1. [[representation-examples|표현의 예]]의 (4)의 (i)에 의해 각 $\lambda_k$는 $(\mathbb{Z}_4, +)$에서 $\mathbb{C}^{\times}$로의 군 준동형이고, 같은 항목의 (2)의 (iii)에 의해 $\rho_k([j]) = \lambda_k([j])\,i_{\mathbb{C}^1}$인 $(\mathbb{C}^1, \rho_k)$는 $\mathbb{Z}_4$의 $1$차원 표현이며 (2)의 (ii)로 이 표현이 정하는 준동형은 $\lambda_k$이다. [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)에 의해 그 지표는 $\lambda_k$이고, [[irreducible-representation|기약 표현]]의 (1)에 의해 이 표현은 기약 표현이다. 따라서 [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\lambda_k \in \operatorname{Irr}(\mathbb{Z}_4)$이다.

   $0 \le k < k' \le 3$이면 $0 < k' - k < 4$이므로 $4 \nmid k - k'$이고, 표현의 예의 (4)의 (ii)에 의해 $\lambda_k \ne \lambda_{k'}$이다. 곧 $A = \{\lambda_0, \lambda_1, \lambda_2, \lambda_3\}$은 원소가 $4$개이다.

   [[number-groups|수로 이루어진 군]]의 (4)에 의해 $\mathbb{Z}_4$는 아벨군이고 $|\mathbb{Z}_4| = 4$이다. [[conjugacy-class|켤레류]]의 (3)에 의해 모든 $a$에서 $\operatorname{cl}(a) = \{a\}$이므로 켤레류 전체의 집합은 $\{\{[0]\}, \{[1]\}, \{[2]\}, \{[3]\}\}$이고 $|\mathcal{K}| = 4$이다. $A \subseteq \operatorname{Irr}(\mathbb{Z}_4)$이고 $|A| = |\mathcal{K}|$이므로 [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (4)에 의해 $A = \operatorname{Irr}(\mathbb{Z}_4)$이다.

   [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$이므로 $\lambda_k([j]) = i^{jk}$이고, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$로 계산하면 값은 다음과 같다.

   | | $[0]$ | $[1]$ | $[2]$ | $[3]$ |
   |---|---|---|---|---|
   | $\lambda_0$ | $1$ | $1$ | $1$ | $1$ |
   | $\lambda_1$ | $1$ | $i$ | $-1$ | $-i$ |
   | $\lambda_2$ | $1$ | $-1$ | $1$ | $-1$ |
   | $\lambda_3$ | $1$ | $-i$ | $-1$ | $i$ |

2. [[class-function|류함수와 그 내적]]의 내적의 정의로, $c_j = \chi_V([j])$라 하면
   $$
   \langle \chi_V, \lambda_k \rangle_{\mathbb{Z}_4} = \frac{1}{4} \sum_{j=0}^{3} c_j\,\overline{\lambda_k([j])}
   $$
   이다. 1의 표로 계산하면
   $$
   \begin{aligned}
   \langle \chi_V, \lambda_0 \rangle &= \tfrac{1}{4}(3 - 1 + 3 - 1) = 1, \\
   \langle \chi_V, \lambda_1 \rangle &= \tfrac{1}{4}(3 + i - 3 - i) = 0, \\
   \langle \chi_V, \lambda_2 \rangle &= \tfrac{1}{4}(3 + 1 + 3 + 1) = 2, \\
   \langle \chi_V, \lambda_3 \rangle &= \tfrac{1}{4}(3 - i - 3 + i) = 0
   \end{aligned}
   $$
   이다(아래첨자 $\mathbb{Z}_4$를 줄여 적었다). 기약 지표 전체의 (5)에 의해
   $$
   \chi_V = \lambda_0 + 2\lambda_2
   $$
   이고, 같은 (5)의 마지막 식에 의해 $\langle \chi_V, \chi_V \rangle_{\mathbb{Z}_4} = 1^2 + 0^2 + 2^2 + 0^2 = 5$이다. $5 \ne 1$이므로 [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $(V, \rho)$는 기약 표현이 아니다.

3. $f$가 어떤 표현 $(W, \rho')$의 지표라 하자. 기약 지표 전체의 (5)에 의해 $\langle f, \lambda_1 \rangle_{\mathbb{Z}_4} = \iota(m)$인 $0$ 이상의 정수 $m$이 있다. 그런데 1의 표로
   $$
   \begin{aligned}
   \langle f, \lambda_1 \rangle_{\mathbb{Z}_4}
   &= \tfrac{1}{4}\bigl(2 + 1 \cdot (-i) \\
   &\qquad + 0 + 1 \cdot i\bigr) \\
   &= \tfrac{1}{2}
   \end{aligned}
   $$
   이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $m = \tfrac{1}{2}$이어야 하는데, $0 < \tfrac{1}{2} < 1$이므로 $\tfrac{1}{2}$은 정수가 아니다. 이것은 어긋나므로 그런 표현은 없다.
:::

:::exercise[류함수가 지표일 판정]
$G$가 유한군이고 $f$가 $G$ 위의 류함수라 하자. $f = \chi_V$인 $G$의 표현 $(V, \rho)$가 있는 것은 정확히 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle f, \chi \rangle_G = \iota(m_\chi)$인 $0$ 이상의 정수 $m_\chi$가 있을 때임을 보여라.
:::

:::solution
*($\Rightarrow$)* $f = \chi_V$이면 [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 각 $\chi \in \operatorname{Irr}(G)$에서 $\langle f, \chi \rangle_G = \iota(m_\chi)$이고, $m_\chi$는 기약 성분의 개수이므로 $0$ 이상의 정수이다.

*($\Leftarrow$)* $0$ 이상의 정수 $s$에 대한 다음 명제 $R_s$를 귀납으로 보인다.

> $R_s$: $G$ 위의 류함수 $f$가 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle f, \chi \rangle_G = \iota(m_\chi)$인 $0$ 이상의 정수 $m_\chi$를 갖고 $\sum_{\chi \in \operatorname{Irr}(G)} m_\chi = s$이면, $f = \chi_V$인 $G$의 표현 $(V, \rho)$가 있다.

기약 지표 전체의 (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이므로 이 합은 정해지는 $0$ 이상의 정수이다.

- $s = 0$이면 $0$ 이상의 정수들의 합이 $0$이므로 모든 $m_\chi = 0$이다. [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (2)에 의해 $f = \sum_{\chi} \langle f, \chi \rangle_G\,\chi = \sum_{\chi} 0 \cdot \chi$는 영함수이다. 영표현 $(\{0\}, \rho)$([[representation-of-a-group|군의 표현]]의 (5))의 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (i)에 의해 영함수이므로 $R_0$이 성립한다.
- $s \ge 1$이고 $R_{s-1}$이 성립한다고 하자. 합이 $s \ge 1$이므로 $m_{\chi_0} \ge 1$인 $\chi_0 \in \operatorname{Irr}(G)$가 있다. $f' = f - \chi_0$으로 두면, 기약 지표 전체의 (1)에 의해 $\chi_0$은 류함수이므로 [[class-function|류함수와 그 내적]]의 (1)에 의해 $f'$도 류함수이다. 같은 항목의 (4)에 의해 내적은 첫째 자리에서 선형이므로, 기약 지표 전체의 (1)과 함께
  $$
  \begin{aligned}
  \langle f', \chi \rangle_G &= \langle f, \chi \rangle_G - \langle \chi_0, \chi \rangle_G \\
  &= \begin{cases} \iota(m_{\chi_0} - 1) & (\chi = \chi_0), \\ \iota(m_\chi) & (\chi \ne \chi_0) \end{cases}
  \end{aligned}
  $$
  이다. 이 정수들은 $0$ 이상이고 그 합은 $s - 1$이므로 $R_{s-1}$에 의해 $f' = \chi_W$인 표현 $(W, \rho')$이 있다. 또 기약 지표 전체의 정의에 의해 $\chi_0 = \chi_U$인 기약 표현 $(U, \sigma)$가 있다. [[direct-sum-of-representations|표현의 직합]]의 (1)에 의해 $(W \oplus U, \rho' \oplus \sigma)$는 $G$의 표현이고, 표현의 지표의 (4)의 (ii)에 의해 그 지표는 $\chi_W + \chi_U = f' + \chi_0 = f$이다. 따라서 $R_s$가 성립한다.

주어진 $f$에 $s = \sum_\chi m_\chi$로 $R_s$를 쓰면 결론을 얻는다.
:::

:::exercise[노름이 4 인 지표의 두 꼴]
$G$가 유한군이고 $(V, \rho)$가 $G$의 표현이며 $\langle \chi_V, \chi_V \rangle_G = 4$라 하자.

1. 다음 둘 가운데 정확히 하나가 성립함을 보여라.
   - 첫째 꼴: $\chi_V = 2\chi$인 $\chi \in \operatorname{Irr}(G)$가 있다.
   - 둘째 꼴: 서로 다른 넷 $\chi_1, \chi_2, \chi_3, \chi_4 \in \operatorname{Irr}(G)$로 $\chi_V = \chi_1 + \chi_2 + \chi_3 + \chi_4$이다.
2. $\mathbb{Z}_2$의 $\mathbb{C}^2$ 위의 자명한 표현은 노름이 $4$이고 첫째 꼴임을 보여라. 또 문제 1의 $1$차원 표현 $(\mathbb{C}^1, \rho_k)$ 넷의 직합 $\bigl(\bigoplus_{k=0}^{3} \mathbb{C}^1, \bigoplus_{k=0}^{3} \rho_k\bigr)$은 노름이 $4$이고 둘째 꼴임을 보여라.
:::

:::solution
1. [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 각 $\chi \in \operatorname{Irr}(G)$에 $0$ 이상의 정수 $m_\chi$가 있어
   $$
   \begin{gathered}
   \chi_V = \sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)\,\chi, \\
   \iota(4) = \sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)^2
   \end{gathered}
   $$
   이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈과 곱셈을 지키는 단사이므로 정수로 $\sum_\chi m_\chi^2 = 4$이다. $0$ 이상인 정수의 합이므로 각 항은 $4$ 이하이고, 따라서 모든 $m_\chi$는 $0$, $1$, $2$ 가운데 하나이다($m \ge 3$이면 $m^2 \ge 9$).

   - $m_{\chi_0} = 2$인 $\chi_0$이 있으면 $m_{\chi_0}^2 = 4$이므로 나머지 항의 합은 $0$이고, 나머지 $m_\chi$는 모두 $0$이다. 그러면 $\chi_V = 2\chi_0$이다(첫째 꼴).
   - 그런 $\chi_0$이 없으면 모든 $m_\chi$가 $0$이거나 $1$이고 $m_\chi^2 = m_\chi$이므로 $m_\chi = 1$인 $\chi$가 정확히 $4$개이다. 그 넷을 $\chi_1, \dots, \chi_4$라 하면 $\chi_V = \chi_1 + \chi_2 + \chi_3 + \chi_4$이다(둘째 꼴).

   두 꼴이 함께 성립하지 않는다는 것: [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (2)의 계수의 유일성에 의해 $\chi_V$의 $\chi$에서의 계수는 $\langle \chi_V, \chi \rangle_G$ 하나로 정해진다. 첫째 꼴이면 계수 $2$인 $\chi$가 있고, 둘째 꼴이면 모든 계수가 $0$이거나 $1$이므로 둘은 함께 성립하지 않는다.

2. *자명한 표현.* [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)와 (1)에 의해 $\mathbb{C}^2$ 위의 자명한 표현의 지표는 $2u_{\mathbb{Z}_2}$이다. 기약 지표 전체의 (1)에 의해 $u_{\mathbb{Z}_2} \in \operatorname{Irr}(\mathbb{Z}_2)$이고 $\langle u, u \rangle = 1$이므로 [[class-function|류함수와 그 내적]]의 (4)의 내적의 선형성으로 $\langle 2u, 2u \rangle_{\mathbb{Z}_2} = 4\langle u, u \rangle_{\mathbb{Z}_2} = 4$이다. 지표가 $2u$이므로 첫째 꼴이다.

   *넷의 직합.* 문제 1의 1에서 $\lambda_0, \dots, \lambda_3$은 $\operatorname{Irr}(\mathbb{Z}_4)$의 서로 다른 원소이고 $\rho_k$의 지표는 $\lambda_k$이다. 표현의 지표의 (4)의 (ii)에 의해 직합의 지표는 $\lambda_0 + \lambda_1 + \lambda_2 + \lambda_3$이고, 기약 지표 전체의 (1)의 정규직교성과 내적의 선형성으로 그 노름은 $\sum_{k, k'} \langle \lambda_k, \lambda_{k'} \rangle = 4$이다. 지표가 서로 다른 네 기약 지표의 합이므로 둘째 꼴이다.
:::

:::exercise[원소가 여덟인 군의 남은 기약 지표]
$G$가 원소를 $8$개 갖는 유한군이고, 켤레류가 정확히 다섯 $C_1 = \{e\}$, $C_2 = \{z\}$, $C_3$, $C_4$, $C_5$이며 $|C_3| = |C_4| = |C_5| = 2$라 하자. 또 $\operatorname{Irr}(G)$가 켤레류 $C_1, \dots, C_5$ 위의 값이 다음과 같은 네 함수 $\lambda_1, \dots, \lambda_4$를 원소로 갖는다고 하자.

| | $C_1$ | $C_2$ | $C_3$ | $C_4$ | $C_5$ |
|---|---|---|---|---|---|
| $\lambda_1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $\lambda_2$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
| $\lambda_3$ | $1$ | $1$ | $-1$ | $1$ | $-1$ |
| $\lambda_4$ | $1$ | $1$ | $-1$ | $-1$ | $1$ |

1. $\operatorname{Irr}(G)$에는 이 넷 말고 원소가 정확히 하나 $\chi$ 더 있음을 보이고 $\chi(e)$를 구하라.
2. $\chi$의 각 켤레류 위의 값을 구하라.
3. $g \in C_j$에서 $|C_G(g)|$를 $j = 1, \dots, 5$마다 구하고, $z \in Z(G)$임을 보여라.
:::

:::solution
1. 표의 네 행은 서로 다르므로 $\lambda_1, \dots, \lambda_4$는 서로 다른 함수이다. [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (3)에 의해 $|\operatorname{Irr}(G)| = |\mathcal{K}| = 5$이므로 $\operatorname{Irr}(G)$에는 이 넷과 다른 원소가 정확히 하나 있다. 그것을 $\chi$라 하자. 각 $\lambda_j$는 $\lambda_j(e) = 1 = \iota(1)$이므로 [[irreducible-characters|기약 지표 전체]]의 (4)에 의해 $d_{\lambda_j} = 1$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 $\sum_{\psi \in \operatorname{Irr}(G)} d_\psi^2 = 8$이므로 $4 + d_\chi^2 = 8$, $d_\chi^2 = 4$이고 $d_\chi$는 자연수이므로 $d_\chi = 2$이다. 곧 $\chi(e) = 2$이다.

2. 기약 지표 전체의 (1)에 의해 $\chi$는 류함수이므로 켤레류마다 값이 하나이다. $g \ne e$이면 정칙 표현의 분해의 (2)에 의해 $\sum_{\psi} \psi(e)\psi(g) = 0$, 곧
   $$
   \begin{aligned}
   2\chi(g) &= -\bigl(\lambda_1(g) + \lambda_2(g) \\
   &\qquad + \lambda_3(g) + \lambda_4(g)\bigr)
   \end{aligned}
   $$
   이다. 표의 열의 합은 $C_2$에서 $4$, $C_3$, $C_4$, $C_5$에서 각각 $0$이므로 $\chi$의 값은 $C_1, \dots, C_5$에서 차례로 $2, -2, 0, 0, 0$이다.

3. [[column-orthogonality|열 직교 관계]]의 (2)에 의해 $g \in C_j$이면 $\iota(|C_G(g)|) = \sum_{\psi} \psi(g)\overline{\psi(g)}$이다. 모든 값이 실수이므로 각 항은 값의 제곱이고,
   $$
   \begin{aligned}
   C_1, C_2&:\ 1 + 1 + 1 + 1 + 4 = 8, \\
   C_3, C_4, C_5&:\ 1 + 1 + 1 + 1 + 0 = 4
   \end{aligned}
   $$
   이다. 곧 $|C_G(g)|$는 차례로 $8, 8, 4, 4, 4$이다. 특히 $|C_G(z)| = 8 = |G|$이고 $C_G(z) \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $C_G(z) = G$이다. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (2)에 의해 $z \in Z(G)$이다. (열 직교 관계의 (1)의 $|C_G(g)| \cdot |\operatorname{cl}(g)| = 8$과도 맞는다.)
:::

:::exercise[중심의 원소에서 기약 지표의 크기]
$G$가 유한군이고 $g \in G$라 하자. 다음 두 조건이 서로 같음을 보여라.

- (i) $g \in Z(G)$이다.
- (ii) 모든 $\chi \in \operatorname{Irr}(G)$에서 $|\chi(g)| = d_\chi$이다.
:::

:::solution
$\chi \in \operatorname{Irr}(G)$마다 $t(\chi) = d_\chi^2 - |\chi(g)|^2$인 실수를 두자.

*각 $t(\chi) \ge 0$이다.* [[irreducible-characters|기약 지표 전체]]의 정의와 (4)에 의해 $\chi = \chi_V$이고 $\dim_{\mathbb{C}} V = d_\chi$인 표현 $(V, \rho)$가 있다. [[character-of-inverse|역원에서의 지표]]의 (2)의 (ii)에 의해 $|\chi(g)| \le d_\chi$이므로 $t(\chi) \ge 0$이다.

*합.* [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $z\overline{z} = \iota(|z|^2)$이고, [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 $\sum_\chi \iota(d_\chi)^2 = \iota(|G|)$, [[column-orthogonality|열 직교 관계]]의 (2)에 의해 $\sum_\chi \chi(g)\overline{\chi(g)} = \iota(|C_G(g)|)$이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (i)와 (5)의 (i)(준동형 $\iota$)로
$$
\iota\Bigl(\sum_\chi t(\chi)\Bigr) = \iota(|G|) - \iota(|C_G(g)|)
$$
이고, $\iota$가 단사이므로 $\sum_\chi t(\chi) = |G| - |C_G(g)|$이다.

*(i) $\Rightarrow$ (ii).* $g \in Z(G)$이면 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (2)에 의해 $C_G(g) = G$이므로 $\sum_\chi t(\chi) = 0$이다. 어떤 $\chi_0$에서 $t(\chi_0) > 0$이라 하자. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)로 $\operatorname{Irr}(G)$를 $\{\chi_0\}$과 나머지로 나누고 (4)의 (ii)를 나머지에 쓰면 $\sum_\chi t(\chi) \ge t(\chi_0) > 0$이 되어 어긋난다. 따라서 모든 $t(\chi) = 0$이고, $|\chi(g)| \ge 0$, $d_\chi > 0$이므로 $|\chi(g)| = d_\chi$이다.

*(ii) $\Rightarrow$ (i).* 모든 $t(\chi) = 0$이면 $|G| - |C_G(g)| = 0$이다. $C_G(g) \subseteq G$이고 원소의 개수가 같으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $C_G(g) = G$이고, 중심화 부분군과 정규화 부분군의 (2)에 의해 $g \in Z(G)$이다.
:::

:::exercise[위수가 같아도 켤레가 아닌 두 원소]
$G = \mathbb{Z}_4$라 하자.

1. $[1]$과 $[3]$의 위수가 같고 두 원소가 켤레가 아님을 보이고, $\chi([1]) \ne \chi([3])$인 $\chi \in \operatorname{Irr}(\mathbb{Z}_4)$를 하나 찾아라.
2. 자연수 $m$마다 $O_m = \{a \in \mathbb{Z}_4 : \operatorname{ord}(a) = m\}$으로 두자. 공집합이 아닌 $O_m$ 전체의 개수를 구하고, 그것이 $|\operatorname{Irr}(\mathbb{Z}_4)|$와 다름을 보여라. 곧 [[characters-span-class-functions|지표가 류함수를 생성한다]]의 (3), (6)에서 켤레류를 "위수가 같은 원소의 집합"으로 바꾸면 성립하지 않는다.
:::

:::solution
1. [[integers-modulo-n|법 n의 정수]]의 계산으로 $[1]$의 배수는 $[1], [2], [3], [0]$이고 $[3]$의 배수는 $[3], [6] = [2], [9] = [1], [12] = [0]$이다. 처음 $[0]$이 되는 것이 넷째이므로 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\operatorname{ord}([1]) = \operatorname{ord}([3]) = 4$이다. 같은 방법으로 $\operatorname{ord}([0]) = 1$, $\operatorname{ord}([2]) = 2$이다.

   [[number-groups|수로 이루어진 군]]의 (4)에 의해 $\mathbb{Z}_4$는 아벨군이므로 [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}([1]) = \{[1]\}$이고 $[3] \notin \operatorname{cl}([1])$이다. 곧 두 원소는 켤레가 아니다. 문제 1의 1의 표에서 $\lambda_1 \in \operatorname{Irr}(\mathbb{Z}_4)$이고 $\lambda_1([1]) = i \ne -i = \lambda_1([3])$이다. (지표가 류함수를 생성한다의 (6)이 말하는 대로, 켤레가 아니므로 이런 $\chi$가 있어야 한다.)

2. 1에 의해 $O_1 = \{[0]\}$, $O_2 = \{[2]\}$, $O_4 = \{[1], [3]\}$이고 그 밖의 $m$에서 $O_m = \emptyset$이다. 따라서 공집합이 아닌 $O_m$은 $3$개이다. 문제 1의 1에서 $|\operatorname{Irr}(\mathbb{Z}_4)| = 4$이므로 둘은 다르다. 또 1에서 $[1]$과 $[3]$은 같은 $O_4$에 들지만 $\lambda_1$의 값이 다르므로, "모든 기약 지표에서 값이 같다"는 것은 "같은 $O_m$에 든다"와 같은 말이 아니다.
:::
