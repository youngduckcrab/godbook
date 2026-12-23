---
title: 근의 부분집합의 합을 근으로 갖는 다항식
title_en: The Polynomial Whose Roots Are the Subset Sums of Roots
aliases: [부분집합의 합의 다항식, 근들의 합을 근으로 갖는 다항식, subset sums of roots, polynomial with subset sums as roots]
kind: lemma
field: number-theory
msc: ["11J81", "12D05"]
level: undergrad
summary: 유리수 계수의 모닉 다항식의 복소수 근을 중복을 세어 늘어놓고, 번호의 부분집합마다 그 번호의 근을 더한 수를 모두 근으로 갖는 다항식을 만들면 이것도 유리수 계수이다. 0 이 되는 합만 떼어 내도 유리수 계수가 남고, 1 + exp(근) 들의 곱은 0 인 합의 개수에 0 이 아닌 합들의 지수함수의 값을 더한 수이다.
requires: [subset, set-operations, function, injective-surjective-bijective, image-and-preimage, inverse-function, finite-set, number-of-functions, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, integral-domain, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, elementary-symmetric-polynomials, roots-and-coefficients, complex-field, splitting-fields-in-complex-numbers, complex-exponential-function]
proof: full
sources:
  - ref: milla-transcendence-of-pi
    loc: "2절 The Transcendence of π, Theorem 2.3 의 증명 (p.10); Theorem 2.2 의 증명, Step 2 (p.5)"
    checked: original
    note: "출처는 정수 계수 다항식의 근 x_1, …, x_m 에서 공집합이 아닌 합 s_1, …, s_n(2^m = 1 + n)을 모두 근으로 갖는 다항식을 만들고, 그 계수가 x_i 의 대칭식이라는 것('since the s_j contain all possible sums of the x_i')에서 정수 계수임을 얻는다. 0 인 합을 떼는 일은 Theorem 2.2 의 증명 Step 2 에서 0 인 근을 a 에 더하는 것으로 한다. 이 항목은 공집합까지 넣어 부분집합을 번호로 쓰고, 계수를 유리수로 둔다."
  - ref: afp-transcendental-numbers
    loc: "transcendental_i_pi 의 증명 (Pi_Transcendental.thy:150–203, 205–266, 268–295)"
    checked: original
    note: "형식 증명은 root' X 를 번호의 집합 X 위의 근의 합, A 를 root' X = 0 인 X 의 개수로 두고(공집합이 들어가므로 A > 0), 곱 (exp (root i) + 1) 을 A 와 0 이 아닌 합들의 지수함수의 값의 합으로 바꾼다. 다항식 P' 이 유리수 계수라는 것은 여러 변수의 다항식이 대칭이라는 것으로 보이고, X 의 거듭제곱을 떼어 Q' 을 얻는다. (1)–(3)과 같은 단계이다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.4절 Case of π (p.4)"
    checked: original
    note: "출처는 β 의 공집합이 아닌 부분열의 합의 열 α′ 에서 0 을 뺀 열 α 를 만들고, k 를 1 에 α′ 의 0 인 항의 개수를 더한 수로 둔다. 계수가 유리수라는 까닭으로 'the components of α′ are stable modulo permutation of the variables β_i' 를 든다."
  - ref: popescu-lindemann-weierstrass
    loc: "2절 π is a transcendental number, Theorem 2.1 의 증명, 식 (2.1), (2.2) (p.9–10)"
    checked: original
    note: "출처는 근을 s개씩 더한 수의 집합 M_s 마다 다항식 P_s 를 만들어 곱하고, 식 (2.2)에서 0 이 아닌 근 β_1, …, β_t('distinct or not')와 k ≥ 1 로 같은 식을 적는다. 계수가 유리수라는 것은 체의 매장이 M_s 를 M_s 로 보낸다는 것으로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항식환과 차수, 모닉은 [[polynomial-ring|다항식환]]과 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, $g \in \mathbb{Q}[X]$의 계수를 $\iota$로 옮긴 $g^{\iota} \in \mathbb{C}[X]$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 것이다. 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 유한집합 위의 합과 곱은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]과 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]], $\exp$는 [[complex-exponential-function|복소 지수함수]]의 것이다.

$g \in \mathbb{Q}[X]$가 모닉이고 그 차수 $d$가 $1$ 이상이며, $\theta_1, \dots, \theta_d$가 $\mathbb{C}[X]$에서
$$
g^{\iota} = (X - \theta_1)(X - \theta_2) \cdots (X - \theta_d)
$$
인 복소수의 열이라 하자. 이런 열은 있고([[roots-and-coefficients|근과 계수의 관계]]의 (5)), 같은 수가 여러 번 나와도 된다. $D = \{1, \dots, d\}$로 두고, $J \subseteq D$마다 $s_J = \sum_{j \in J} \theta_j$로 둔다. $s_{\emptyset} = 0$이다. $D$의 멱집합 $\mathscr{P}(D)$를
$$
\begin{aligned}
Z &= \{J \in \mathscr{P}(D) : s_J = 0\}, \\
N &= \{J \in \mathscr{P}(D) : s_J \ne 0\}
\end{aligned}
$$
으로 나누고 $k = |Z|$, $r = |N|$으로 둔다. 그러면 $k \ge 1$이고 $k + r = 2^d$이며 다음이 성립한다.

1. (모든 합)
   $$
   P^{\iota} = \prod_{J \in \mathscr{P}(D)} (X - s_J)
   $$
   인 $P \in \mathbb{Q}[X]$가 정확히 하나 있다. $P$는 차수가 $2^d$인 모닉 다항식이다.
2. ($0$이 아닌 합)
   $$
   P_1^{\iota} = \prod_{J \in N} (X - s_J)
   $$
   인 $P_1 \in \mathbb{Q}[X]$가 정확히 하나 있다. $P_1$은 차수가 $r$인 모닉 다항식이고, $P = X^k P_1$이며 $P_1(0) \ne 0$이다.
3. (지수함수의 값)
   $$
   \begin{aligned}
   &\prod_{j \in D} \bigl(1 + \exp(\theta_j)\bigr) \\
   &\quad = \iota(k) + \sum_{J \in N} \exp(s_J)
   \end{aligned}
   $$
   이다.
4. (유한 열로 쓴 꼴) $J_1, \dots, J_r$이 $N$의 원소를 한 번씩 늘어놓은 열이고 $\beta_i = s_{J_i}$라 하자. 그러면 모든 $i$에서 $\beta_i \ne 0$이고
   $$
   \begin{aligned}
   &P_1^{\iota} = (X - \beta_1) \cdots (X - \beta_r), \\
   &\prod_{j \in D} \bigl(1 + \exp(\theta_j)\bigr) \\
   &\quad = \iota(k) + \sum_{i=1}^{r} \exp(\beta_i)
   \end{aligned}
   $$
   이다. 서로 다른 $i$에서 $\beta_i$가 같을 수 있다. $r = 0$인 것은 정확히 $\theta_1, \dots, \theta_d$가 모두 $0$일 때, 곧 $g = X^d$일 때이다.
:::

:::english
The polynomial ring, the degree and monic polynomials are those of polynomial rings and of the degree of a polynomial, and $g^{\iota} \in \mathbb{C}[X]$, obtained from $g \in \mathbb{Q}[X]$ by applying $\iota$ to the coefficients, is that of (2) of splitting fields in $\mathbb{C}$. The function $\iota$ and the convention of writing a real number in place of a complex number are those of the field of complex numbers, sums and products over a finite set are those of sums over a finite set with values in an abelian group and of products over a finite set with values in a commutative ring, and $\exp$ is the complex exponential function.

Let $g \in \mathbb{Q}[X]$ be monic of degree $d \ge 1$, and let $\theta_1, \dots, \theta_d$ be a sequence of complex numbers with
$$
g^{\iota} = (X - \theta_1)(X - \theta_2) \cdots (X - \theta_d)
$$
in $\mathbb{C}[X]$. Such a sequence exists (by (5) of roots and coefficients), and the same number may occur several times. Put $D = \{1, \dots, d\}$ and $s_J = \sum_{j \in J} \theta_j$ for each $J \subseteq D$, so that $s_{\emptyset} = 0$. Divide the power set $\mathscr{P}(D)$ of $D$ into
$$
\begin{aligned}
Z &= \{J \in \mathscr{P}(D) : s_J = 0\}, \\
N &= \{J \in \mathscr{P}(D) : s_J \ne 0\} ,
\end{aligned}
$$
and put $k = |Z|$ and $r = |N|$. Then $k \ge 1$ and $k + r = 2^d$, and the following hold.

1. (All sums) There is exactly one $P \in \mathbb{Q}[X]$ with
   $$
   P^{\iota} = \prod_{J \in \mathscr{P}(D)} (X - s_J) .
   $$
   It is a monic polynomial of degree $2^d$.
2. (The nonzero sums) There is exactly one $P_1 \in \mathbb{Q}[X]$ with
   $$
   P_1^{\iota} = \prod_{J \in N} (X - s_J) .
   $$
   It is a monic polynomial of degree $r$, and $P = X^k P_1$ and $P_1(0) \ne 0$.
3. (Values of the exponential function)
   $$
   \begin{aligned}
   &\prod_{j \in D} \bigl(1 + \exp(\theta_j)\bigr) \\
   &\quad = \iota(k) + \sum_{J \in N} \exp(s_J) .
   \end{aligned}
   $$
4. (The form with finite sequences) Let $J_1, \dots, J_r$ be a sequence listing each element of $N$ once, and put $\beta_i = s_{J_i}$. Then $\beta_i \ne 0$ for every $i$, and
   $$
   \begin{aligned}
   &P_1^{\iota} = (X - \beta_1) \cdots (X - \beta_r), \\
   &\prod_{j \in D} \bigl(1 + \exp(\theta_j)\bigr) \\
   &\quad = \iota(k) + \sum_{i=1}^{r} \exp(\beta_i) .
   \end{aligned}
   $$
   The numbers $\beta_i$ may coincide for different $i$. We have $r = 0$ exactly when $\theta_1, \dots, \theta_d$ are all $0$, that is, when $g = X^d$.
:::

## 직관

$1 + \exp(\theta_j)$들을 모두 곱해 풀면 괄호마다 $1$이나 $\exp(\theta_j)$를 고르게 되고, $\exp(\theta_j)$를 고른 번호의 집합이 $J$이면 $\exp(s_J)$가 나옵니다. 그래서 곱 하나가 지수함수의 값 $2^d$개의 합으로 바뀝니다. 그 가운데 $s_J = 0$인 항은 $1$이므로, 이런 항을 모으면 자연수 $k$가 됩니다. $J = \emptyset$이 늘 그런 항이어서 $k$는 $0$이 되지 않습니다.

새로 나타난 지수 $s_J$들도 유리수 계수 다항식 하나의 근 전체를 이룬다는 것이 (1)입니다. 근의 번호를 뒤섞으면 부분집합들이 서로 자리를 바꿀 뿐이므로, $s_J$ 전체로 만든 곱의 계수는 근의 차례에 상관없는 식입니다. 근의 대칭식의 값은 원래 다항식의 계수로 나타낼 수 있고, 그 계수가 유리수입니다.

세는 단위는 합의 값이 아니라 부분집합입니다. 서로 다른 $J$에서 $s_J$가 같으면 그 수는 $P$의 여러 번 겹친 근이 되고, (3)의 오른쪽에도 그만큼 여러 번 나타납니다.

## 증명

:::idea
계수가 $\mathbb{Q}[X_1, \dots, X_d]$에 있는 다항식 $\prod_J (X - \sum_{j \in J} X_j)$를 만들어 그 계수가 대칭다항식임을 보이고, $X_j$에 $\theta_j$를 넣습니다. 지수함수의 등식은 유한 합들의 곱의 전개의 $1$을 더한 꼴입니다.
:::

:::hint
전단사 $\sigma : D \to D$는 $J$를 상 $\sigma(J)$로 보내어 $\mathscr{P}(D)$에서 자신으로의 전단사를 준다.
:::

:::hint
$X^k R$의 계수는 $R$의 계수를 $k$자리 옮긴 것이다. $X^k R$의 계수가 모두 유리수에서 왔으면 $R$의 계수도 그렇다.
:::

:::proof
"곱의 (n)"은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (n)이고, "합의 (n)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (n)이다.

$\mathscr{P}(D)$는 원소를 $2^d$개 갖는 유한집합이고([[number-of-functions|함수의 개수]]의 (5)의 (ii)) 서로소인 $Z$와 $N$의 합집합이므로 $k + r = 2^d$이다(합의 (7)의 (i)). $\emptyset \in Z$이므로 $k \ge 1$이다. $g$에 $g^{\iota}$를 대응시키는 함수 $\mathbb{Q}[X] \to \mathbb{C}[X]$는 단사인 환 준동형이고 차수와 모닉인지를 바꾸지 않는다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (ii)). 따라서 (1)과 (2)의 $P$, $P_1$은 있으면 하나뿐이다.

**1의 증명.** $B = \mathbb{Q}[X_1, \dots, X_d]$를 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하고, $J \subseteq D$마다 $\ell_J = \sum_{j \in J} X_j \in B$로 두자. $B$를 계수의 환으로 갖는 다항식환 $B[X]$에서
$$
F = \prod_{J \in \mathscr{P}(D)} (X - \ell_J)
$$
를 생각한다. $F$는 차수가 $2^d$인 모닉 다항식이다(곱의 (10)의 (i)). $q_i = \operatorname{coef}_i(F) \in B$로 쓰자.

$q_i$가 [[elementary-symmetric-polynomials|대칭다항식]]임을 보인다. $\sigma : D \to D$가 전단사라 하자. $f$에 $\sigma f = f(X_{\sigma(1)}, \dots, X_{\sigma(d)})$를 대응시키는 함수 $B \to B$는 환 동형사상이고([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (2)) $X_j$를 $X_{\sigma(j)}$로 보낸다. 그러므로 $\sigma \ell_J = \sum_{j \in J} X_{\sigma(j)} = \ell_{\sigma(J)}$이다(합의 (5)의 (i)과 (3)). 이 동형사상으로 $F$의 계수를 옮긴 다항식은 곱의 (10)의 (ii)에 의해 $\prod_J (X - \ell_{\sigma(J)})$이다. $J$를 $\sigma(J)$로 보내는 함수 $\mathscr{P}(D) \to \mathscr{P}(D)$는 $J$를 $\sigma^{-1}(J)$로 보내는 함수를 역으로 갖는 전단사이므로, 곱의 (3)에 의해 이 곱은 $F$이다. 따라서 모든 $i$에서 $\sigma q_i = q_i$이다. $\sigma$는 아무 전단사이므로 $q_i$는 대칭다항식이다.

$\psi : B \to \mathbb{C}$를 $f$에 $f^{\iota}(\theta_1, \dots, \theta_d)$를 대응시키는 환 준동형이라 하자([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)). $\psi(X_j) = \theta_j$이므로 $\psi(\ell_J) = s_J$이고, $F$의 계수를 $\psi$로 옮긴 다항식은 $\prod_J (X - s_J)$이다(곱의 (10)의 (ii)). 그 $i$차 계수는 $\psi(q_i) = q_i^{\iota}(\theta_1, \dots, \theta_d)$이고, $q_i$가 대칭다항식이므로 [[roots-and-coefficients|근과 계수의 관계]]의 (5)의 (i)에 의해 $\iota(p_i)$인 유리수 $p_i$가 있다. $\iota$는 단사이므로 $p_i$는 하나로 정해진다. $P = \sum_{i=0}^{2^d} p_i X^i$로 두면 $P^{\iota} = \prod_J (X - s_J)$이다. 이것은 차수가 $2^d$인 모닉 다항식이므로 $P$도 그렇다.

**2의 증명.** $R = \prod_{J \in N} (X - s_J) \in \mathbb{C}[X]$로 두자. $J \in Z$이면 $X - s_J = X$이므로 곱의 (6)의 (ii)와 (4)의 (ii)에 의해 $P^{\iota} = X^k R$이다. [[polynomial-ring|다항식환]]의 (4)의 (ii)에 의해 $0$ 이상인 모든 $i$에서
$$
\begin{aligned}
\operatorname{coef}_i(R) &= \operatorname{coef}_{i+k}(P^{\iota}) \\
&= \iota(\operatorname{coef}_{i+k}(P))
\end{aligned}
$$
이다. 그러므로 $i$차 계수가 $\operatorname{coef}_{i+k}(P)$인 $P_1 \in \mathbb{Q}[X]$를 두면 $P_1^{\iota} = R$이다. $R$은 차수가 $|N| = r$인 모닉 다항식이므로 $P_1$도 그렇다. $(X^k P_1)^{\iota} = X^k R = P^{\iota}$이므로 $P = X^k P_1$이다. 또 곱의 (10)의 (ii)에 의해 $\iota(P_1(0)) = R(0) = \prod_{J \in N} (-s_J)$이고, $\mathbb{C}$는 [[field|체]]여서 [[integral-domain|정역]]이며 모든 $J \in N$에서 $-s_J \ne 0$이므로 이것은 $0$이 아니다(곱의 (8)).

**3의 증명.** [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)와 (5)의 (i)에 의해
$$
\begin{aligned}
&\prod_{j \in D} \bigl(1 + \exp(\theta_j)\bigr) \\
&\quad = \sum_{J \in \mathscr{P}(D)} \prod_{j \in J} \exp(\theta_j) \\
&\quad = \sum_{J \in \mathscr{P}(D)} \exp(s_J)
\end{aligned}
$$
이다. 이 합을 $Z$ 위의 합과 $N$ 위의 합으로 나눈다(합의 (7)의 (i)). $J \in Z$이면 $\exp(s_J) = \exp(0) = 1$이므로 $Z$ 위의 합은 $k \cdot 1 = \iota(k)$이다(합의 (4)의 (iii)).

**4의 증명.** $i$를 $J_i$로 보내는 함수는 $\{1, \dots, r\}$에서 $N$으로의 전단사이므로, 앞의 두 등식은 (2)와 (3)을 이 전단사로 옮긴 것이다(곱의 (3)과 (2)의 (i), 합의 (3)과 (2)의 (i)). $J_i \in N$이므로 $\beta_i \ne 0$이다. 모든 $\theta_j$가 $0$이면 모든 $s_J$가 $0$이므로 $r = 0$이고, 이때 $g^{\iota} = X^d$이므로 $g = X^d$이다. $g = X^d$이면 모든 $j$에서 $\theta_j^d = g^{\iota}(\theta_j) = 0$이므로 $\theta_j = 0$이다. $\theta_j \ne 0$인 $j$가 있으면 $\{j\} \in N$이므로 $r \ge 1$이다.
:::

## 예시와 반례

:::example[$X^2 - 2$의 근의 합]
$g = X^2 - 2$이면 $\theta_1 = \sqrt{2}$, $\theta_2 = -\sqrt{2}$로 둘 수 있습니다($\sqrt{2}$는 $\iota(\sqrt{2})$를 뜻합니다). 네 부분집합의 합은 $0$, $\sqrt{2}$, $-\sqrt{2}$, $0$이므로 $k = 2$, $r = 2$이고
$$
\begin{gathered}
P = X^2 (X^2 - 2), \quad P_1 = X^2 - 2
\end{gathered}
$$
입니다. (3)은 $(1 + \exp(\sqrt{2}))(1 + \exp(-\sqrt{2})) = 2 + \exp(\sqrt{2}) + \exp(-\sqrt{2})$입니다.
:::

:::example[$X^2 + X + 1$의 근의 합]
$g = X^2 + X + 1$의 두 근을 $\theta_1$, $\theta_2$라 하면 $\theta_1 + \theta_2 = -1$입니다. 네 합은 $0$, $\theta_1$, $\theta_2$, $-1$이므로 $k = 1$, $r = 3$이고
$$
\begin{aligned}
P_1 &= (X^2 + X + 1)(X + 1) \\
&= X^3 + 2X^2 + 2X + 1
\end{aligned}
$$
입니다. $P_1$이 $g$의 배수이기는 해도 $g$와 같지는 않습니다.
:::

:::example[합이 겹치는 삼차식]
$g = X^3 - 2$의 근을 $\theta_1, \theta_2, \theta_3$이라 하면 그 합은 $0$입니다. 그래서 두 근의 합은 남은 한 근의 부호를 바꾼 것이고, 여덟 개의 합은 $0, \theta_1, \theta_2, \theta_3, -\theta_3, -\theta_2, -\theta_1, 0$입니다. $k = 2$이고
$$
P_1 = (X^3 - 2)(X^3 + 2) = X^6 - 4
$$
입니다.
:::

:::counterexample[같은 값의 합을 한 번만 세면 (3)이 깨지는 예]
$g = (X - 1)^2$이면 $\theta_1 = \theta_2 = 1$이고 네 합은 $0, 1, 1, 2$입니다. $P_1 = (X - 1)^2 (X - 2)$이고 (3)의 양쪽은 $(1 + \exp(1))^2 = 1 + 2\exp(1) + \exp(2)$입니다. 서로 다른 값 $1$, $2$만 한 번씩 더한 $1 + \exp(1) + \exp(2)$는 왼쪽보다 $\exp(1)$만큼 작습니다.
:::

## 확인 질문

:::check[$g$의 계수가 모두 정수이면 $P$와 $P_1$의 계수도 모두 정수인가?]
그렇습니다. 증명의 $F$는 계수가 정수인 다항식 $\ell_J$로 만든 곱이므로 $q_i$의 계수가 모두 정수이고, [[roots-and-coefficients|근과 계수의 관계]]의 (5)의 (ii)에 의해 $q_i^{\iota}(\theta_1, \dots, \theta_d)$는 정수를 $\iota$로 옮긴 수입니다. $P_1$의 계수는 $P$의 계수 가운데 일부입니다.
:::

:::check[근 $\theta_j$ 가운데 하나가 $0$이면 $k$는 짝수인가?]
그렇습니다. $\theta_t = 0$이면 $t \notin J$인 $J$마다 $s_{J \cup \{t\}} = s_J$입니다. 그러므로 $Z$의 원소는 $J$와 $J \cup \{t\}$의 쌍으로 나뉘고 $k$는 $2$의 배수입니다. $N$도 같은 방식으로 나뉘므로 $r$도 짝수입니다.
:::
