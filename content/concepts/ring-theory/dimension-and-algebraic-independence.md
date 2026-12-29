---
title: 유한생성 대수의 크룰 차원과 대수적 독립
title_en: Krull Dimension of Finitely Generated Algebras and Algebraic Independence
aliases: [대수적으로 독립인 원소와 차원, 뇌터 정규화의 길이와 차원, dimension and algebraic independence, dimension via Noether normalization]
kind: theorem
field: ring-theory
msc: ["13C15", "13B25"]
level: undergrad
summary: 체 위의 유한생성 가환 대수의 크룰 차원은 뇌터 정규화의 길이와 같고, 그 안에서 대수적으로 독립인 원소의 가장 많은 개수와도 같다. 따라서 뇌터 정규화의 길이는 고르는 방법과 관계없이 하나로 정해진다.
requires: [field, maximal-condition-on-submodules, number-of-functions, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, dimension-over-a-field, algebraically-independent-numbers, integral-element-over-a-ring, finitely-generated-algebra, noether-normalization, krull-dimension, dimension-of-an-integral-extension, dimension-of-a-polynomial-ring-over-a-field]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Noether normalization, Lemma 00OY, algebra.tex:28042–28072; 절 Dimension of finite type algebras over fields, reprise, Lemma 00P0, algebra.tex:28195–28216; 절 Applications of dimension theory, Lemma 0ALW, algebra.tex:14797–14846"
    checked: original
    note: "출처의 Lemma 00P0 은 S 가 정역일 때 dim(S) 가 S 의 분수체의 초월 차수와 같다는 것이다. 이 항목은 분수체를 쓰지 않고 A 안의 대수적으로 독립인 원소의 개수로 적었고, A 가 정역이라고 가정하지 않는다. (1)의 정규화의 길이가 차원이라는 것은 Lemma 00OY 의 뒷부분에 해당한다. (2)의 증명은 단항식의 값이 놓이는 공간의 차원을 세는 것으로, 출처의 증명과 다르다. (5)에서 크룰 차원이 0 인 것과 유한차원인 것이 같다는 부분은 Lemma 0ALW 의 (1)과 (5)이다. 출처는 그 증명의 끝에 뇌터 정규화를 쓰는 길도 있다고 적는데, 이 항목이 그 길을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]라 하자. 가환 $k$-대수, $k$-대수 준동형, 대입한 값 $f(a)$는 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이고, 뇌터 정규화와 그 길이는 [[noether-normalization|뇌터 정규화]]의 것, 크룰 차원은 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 것이다.

**대수적 독립.** $A$가 가환 $k$-대수이고 $m \ge 0$, $z_1, \dots, z_m \in A$라 하자. $f(z_1, \dots, z_m) = 0$인 $f \in k[Z_1, \dots, Z_m]$이 영다항식뿐일 때, 곧 $f$를 $f(z_1, \dots, z_m)$으로 보내는 준동형 $k[Z_1, \dots, Z_m] \to A$가 단사일 때, 열 $z_1, \dots, z_m$이 **$k$ 위에서 대수적으로 독립**(algebraically independent over $k$)이라 한다. 여기서 $k[Z_1, \dots, Z_m]$은 부정원을 $Z_1, \dots, Z_m$으로 쓴 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 빈 열은 대수적으로 독립이다. $A = \mathbb{C}$이고 $k = \iota(\mathbb{Q})$이면 [[algebraically-independent-numbers|대수적으로 독립인 수]]의 뜻과 같다.

$A$가 유한생성 가환 $k$-대수라 하자. 다음이 성립한다.

1. (정규화의 길이) $y_1, \dots, y_d$가 $A$의 뇌터 정규화이면 $\operatorname{kdim} A = d$이다. 따라서 $A$의 뇌터 정규화는 모두 길이가 같다.
2. (독립인 원소의 개수) $A$의 원소의 열 $z_1, \dots, z_m$이 $k$ 위에서 대수적으로 독립이면 $m \le \operatorname{kdim} A$이다. 길이가 $\operatorname{kdim} A$인 대수적으로 독립인 열이 있다. 곧 $\operatorname{kdim} A$는 $A$ 안에서 $k$ 위에서 대수적으로 독립인 열의 가장 큰 길이이다.
3. (생성원의 개수) $a_1, \dots, a_n$이 $A$를 생성하면 $\operatorname{kdim} A \le n$이다. $\operatorname{kdim} A = n$인 것은 정확히 $a_1, \dots, a_n$이 $k$ 위에서 대수적으로 독립일 때, 곧 $X_i$를 $a_i$로 보내는 $k$-대수 준동형 $k[X_1, \dots, X_n] \to A$가 전단사일 때이다.
4. (포함되는 대수) $A'$도 유한생성 가환 $k$-대수이고 단사인 $k$-대수 준동형 $A \to A'$이 있으면 $\operatorname{kdim} A \le \operatorname{kdim} A'$이다.
5. (크룰 차원이 $0$인 경우) 다음 세 조건은 서로 같다: $\operatorname{kdim} A = 0$이다, $A$의 모든 소 아이디얼이 극대 아이디얼이다, $A$는 $k$ 위에서 [[dimension-over-a-field|유한차원]]이다.
:::

:::english
Let $k$ be a field. Commutative $k$-algebras, homomorphisms of $k$-algebras and the value $f(a)$ are as in finitely generated algebras over a commutative ring, Noether normalizations and their length are as in Noether normalization, and the Krull dimension is as in chains of prime ideals and Krull dimension.

**Algebraic independence.** Let $A$ be a commutative $k$-algebra, $m \ge 0$ and $z_1, \dots, z_m \in A$. If the zero polynomial is the only $f \in k[Z_1, \dots, Z_m]$ with $f(z_1, \dots, z_m) = 0$, that is, if the homomorphism $k[Z_1, \dots, Z_m] \to A$ sending $f$ to $f(z_1, \dots, z_m)$ is injective, the sequence $z_1, \dots, z_m$ is called **algebraically independent over $k$**. Here $k[Z_1, \dots, Z_m]$ is the polynomial ring in several variables with the indeterminates written $Z_1, \dots, Z_m$. The empty sequence is algebraically independent. If $A = \mathbb{C}$ and $k = \iota(\mathbb{Q})$, this agrees with the meaning in algebraically independent numbers.

Let $A$ be a finitely generated commutative $k$-algebra. The following hold.

1. (The length of a normalization) If $y_1, \dots, y_d$ is a Noether normalization of $A$, then $\operatorname{kdim} A = d$. Hence all Noether normalizations of $A$ have the same length.
2. (The number of independent elements) If a sequence $z_1, \dots, z_m$ of elements of $A$ is algebraically independent over $k$, then $m \le \operatorname{kdim} A$. There is an algebraically independent sequence of length $\operatorname{kdim} A$. That is, $\operatorname{kdim} A$ is the largest length of a sequence in $A$ which is algebraically independent over $k$.
3. (The number of generators) If $a_1, \dots, a_n$ generate $A$, then $\operatorname{kdim} A \le n$. We have $\operatorname{kdim} A = n$ exactly when $a_1, \dots, a_n$ are algebraically independent over $k$, that is, when the homomorphism of $k$-algebras $k[X_1, \dots, X_n] \to A$ sending $X_i$ to $a_i$ is bijective.
4. (Algebras contained in others) If $A'$ is also a finitely generated commutative $k$-algebra and there is an injective homomorphism of $k$-algebras $A \to A'$, then $\operatorname{kdim} A \le \operatorname{kdim} A'$.
5. (Krull dimension $0$) The following three conditions are equivalent: $\operatorname{kdim} A = 0$; every prime ideal of $A$ is maximal; $A$ is finite-dimensional over $k$.
:::

## 직관

차원을 재는 방법이 세 가지 나왔습니다. 소 아이디얼을 한 줄로 세우는 방법, 도형을 평평한 공간 위에 유한 겹으로 얹는 방법, 서로 관계없이 움직일 수 있는 함수의 개수를 세는 방법입니다. 이 정리는 체 위의 유한생성 가환 대수에서 세 수가 같다고 말합니다.

셋째 방법을 곡면의 예로 생각해 봅시다. 곡면 $Z^2 = X^2 + Y^2$ 위에서 $X$와 $Y$는 서로 아무 다항식 관계도 없이 움직입니다. $Z$까지 넣으면 $Z^2 = X^2 + Y^2$이라는 관계가 생깁니다. 다른 함수 셋을 아무리 잘 골라도 관계가 생긴다는 것이 (2)입니다.

왜 관계가 생길 수밖에 없는지는 세어 보면 알 수 있습니다. 원소가 $m$개이면 지수가 모두 $t$ 이하인 단항식은 $(t + 1)^m$개입니다. 그런데 그 값은 모두 $A$ 안에서 부정원 $d$개의 다항식 가운데 차수가 $t$에 비례하는 것 몇 벌로 이루어진 공간에 들어가고, 그 공간의 차원은 $t^d$ 정도로만 자랍니다. $m > d$이면 $t$가 클 때 단항식이 자리보다 많아지므로 일차 관계가 생깁니다.

## 증명

:::idea
(1)은 뇌터 정규화가 유한 확대라는 데서 나온다. (2)는 독립인 원소의 단항식의 개수와, 그 값이 놓이는 유한차원 공간의 차원을 견준다.
:::

:::hint
(2) $A = \sum_{j} k[y]w_j$로 쓰고, 계수의 전체 차수가 $s$ 이하인 원소 전체를 $F_s$라 하세요. $F_s$와 $F_t$의 원소를 곱하면 어디에 속하나요?
:::

:::hint
(3) 관계식이 하나라도 있으면 뇌터 정규화의 길이를 $n - 1$ 이하로 잡을 수 있습니다.
:::

:::proof
**1.** $C = k[y_1, \dots, y_d]$라 하면 $C$는 $k[Y_1, \dots, Y_d]$와 동형이고 $A$는 $C$의 유한 확대이다. $A$는 [[finitely-generated-algebra|유한생성 대수]]의 (4)에 의해 극대 조건을 갖고, [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)에 의해 $C$의 정수적 확대이다. [[dimension-of-an-integral-extension|정수적 확대의 크룰 차원]]의 (2)와 [[dimension-of-a-polynomial-ring-over-a-field|체 위 다항식환의 크룰 차원]]의 (2)에 의해 $\operatorname{kdim} A = \operatorname{kdim} C = d$이다. 크룰 차원은 하나로 정해지므로 뒤 문장이 나온다.

**2.** 뇌터 정규화의 (1)에 의해 $A$의 뇌터 정규화 $y_1, \dots, y_d$가 있고 (1)에 의해 $d = \operatorname{kdim} A$이다. 이 열은 정의에 의해 대수적으로 독립이므로 둘째 문장이 성립한다. 첫 문장을 보이자. $z_1, \dots, z_m$이 대수적으로 독립이라 하자. $m = 0$이면 분명하므로 $m \ge 1$이라 하자. 아래에서 $q \in k[Y_1, \dots, Y_d]$에 대하여 $q(y) = q(y_1, \dots, y_d)$로 쓴다.

(공간 $F_s$) $A$는 $k[y_1, \dots, y_d]$-가군으로 유한생성이므로 생성원에 $1$을 더하여 $w_1 = 1$이고 $A$의 모든 원소가
$$
\sum_{j=1}^{r} q_j(y) w_j \qquad (q_j \in k[Y_1, \dots, Y_d])
$$
꼴인 $w_1, \dots, w_r \in A$($r \ge 1$)를 잡을 수 있다. $0$ 이상인 정수 $s$에 대하여 $F_s$를, 모든 $q_j$가 $0$이거나 $\operatorname{tdeg} q_j \le s$인 $\sum_{j=1}^{r} q_j(y) w_j$ 전체의 집합이라 하자($\operatorname{tdeg}$는 [[total-degree-and-homogeneous-polynomials|전체 차수]]이다). $F_s$는 $A$의 $k$-부분공간이고 $s \le t$이면 $F_s \subseteq F_t$이며 $1 \in F_0$이다.

$w_iw_j = \sum_{l=1}^{r} c_{ijl}(y) w_l$과 $z_i = \sum_{j=1}^{r} p_{ij}(y) w_j$인 다항식 $c_{ijl}$, $p_{ij} \in k[Y_1, \dots, Y_d]$를 유한 개 잡고, 그 가운데 $0$이 아닌 것의 전체 차수가 모두 $e$ 이하인 정수 $e \ge 1$을 잡자. 모든 $i$에서 $z_i \in F_e$이다. $u = \sum_i q_i(y)w_i \in F_s$이고 $v = \sum_j q'_j(y)w_j \in F_t$이면
$$
uv = \sum_{l=1}^{r} \Bigl(\sum_{i,j} q_i q'_j c_{ijl}\Bigr)(y)\, w_l
$$
이고, 전체 차수의 (3)의 (ii)와 (iii)에 의해 안쪽의 다항식은 $0$이거나 전체 차수가 $s + t + e$ 이하이다. 곧 $uv \in F_{s+t+e}$이다.

(단항식의 값) 지수 벡터 $\alpha \in \mathbb{Z}_{\ge 0}^{m}$마다 $z^\alpha = z_1^{\alpha_1} \cdots z_m^{\alpha_m} \in F_{2e|\alpha|}$임을 $|\alpha|$에 관한 귀납법으로 보인다. $|\alpha| = 0$이면 $z^\alpha = 1 \in F_0$이다. $|\alpha| \ge 1$이면 [[exponent-vectors|지수 벡터]]의 (4)의 (iv)에 의해 $|\beta| = |\alpha| - 1$이고 $z^\alpha = z^\beta z_i$인 $\beta$와 $i$가 있다. $z^\beta \in F_{2e(|\alpha| - 1)}$이고 $z_i \in F_e$이므로
$$
z^\alpha \in F_{2e(|\alpha| - 1) + e + e} = F_{2e|\alpha|}
$$
이다.

(세기) $t$가 자연수라 하자. 모든 성분이 $t$ 이하인 $\alpha \in \mathbb{Z}_{\ge 0}^{m}$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $(t + 1)^m$개이고, 이때 $|\alpha| \le mt$이므로 $z^\alpha \in F_{2emt}$이다. $z_1, \dots, z_m$이 대수적으로 독립이므로 $k[Z_1, \dots, Z_m] \to A$는 단사인 $k$-선형사상이고, 서로 다른 단항식은 여러 변수의 다항식환의 (8)에 의해 일차독립이므로, 이 $(t + 1)^m$개의 $z^\alpha$는 서로 다르고 $k$ 위에서 일차독립이다.

한편 $s = 2emt$라 하면 $F_s$는 $|\beta| \le s$인 $\beta \in \mathbb{Z}_{\ge 0}^{d}$와 $1 \le j \le r$에 대한 $y^\beta w_j$로 생성된다. 그런 $\beta$는 모든 성분이 $s$ 이하이므로 $(s + 1)^d$개 이하이다. 따라서 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해
$$
\begin{aligned}
(t + 1)^m &\le r(2emt + 1)^d \\
&\le r(2em + 1)^d (t + 1)^d
\end{aligned}
$$
이다. 뒤의 부등식은 $2emt + 1 \le (2em + 1)(t + 1)$에서 나온다. $m > d$라고 하면 $m - d \ge 1$이므로, 양변을 $(t + 1)^d$으로 나누어
$$
t + 1 \le (t + 1)^{m-d} \le r(2em + 1)^d
$$
을 얻는다. 오른쪽은 $t$와 관계없는 수이고 $t$는 아무 자연수이므로 모순이다. 따라서 $m \le d$이다.

**3.** 뇌터 정규화의 (1)에 의해 길이가 $n$ 이하인 뇌터 정규화가 있으므로 (1)에 의해 $\operatorname{kdim} A \le n$이다. $a_1, \dots, a_n$이 대수적으로 독립이 아니면 뇌터 정규화의 (2)에 의해 길이가 $n - 1$ 이하인 것이 있으므로 $\operatorname{kdim} A \le n - 1$이다. 대수적으로 독립이면 같은 (2)에 의해 $a_1, \dots, a_n$이 뇌터 정규화이므로 $\operatorname{kdim} A = n$이다. $a_1, \dots, a_n$이 $A$를 생성하므로 $k[X_1, \dots, X_n] \to A$는 전사이고, 단사인 것은 대수적으로 독립인 것과 같다.

**4.** $\theta : A \to A'$이 단사인 $k$-대수 준동형이고 $y_1, \dots, y_d$가 $A$의 뇌터 정규화라 하자. $f(\theta(y_1), \dots, \theta(y_d)) = \theta(f(y_1, \dots, y_d))$이므로([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (5)) $\theta(y_1), \dots, \theta(y_d)$는 대수적으로 독립이다. $A'$에 (2)를 쓰면 $\operatorname{kdim} A = d \le \operatorname{kdim} A'$이다.

**5.** $A$는 [[maximal-condition-on-submodules|극대 조건]]을 가지므로 크룰 차원의 (3)의 (i)과 (ii)에 의해 앞의 두 조건은 같다. $y_1, \dots, y_d$가 뇌터 정규화이면 (1)에 의해 $\operatorname{kdim} A = 0$인 것은 $d = 0$인 것이고, 뇌터 정규화의 (3)에 의해 이것은 $A$가 유한차원인 것과 같다.
:::

## 예시와 반례

:::example[원뿔의 환]
$k$가 체이고 $A = k[X, Y, Z]/(Z^2 - X^2 - Y^2)$이라 합시다. $Z$의 잉여류 $z$는 $k[x, y]$ 위에서 모닉 다항식의 근이고, $k[X, Y] \to A$는 단사입니다. $0$이 아닌 $Z^2 - X^2 - Y^2$의 배수는 $Z$에 대한 차수가 $2$ 이상이기 때문입니다. 따라서 $x, y$가 뇌터 정규화이고 $\operatorname{kdim} A = 2$입니다. $x$, $y$, $z$는 대수적으로 독립이 아닙니다.
:::

:::example[부분환의 차원]
$k[T^2, T^3] \subseteq k[T]$에서 (4)에 의해 앞의 크룰 차원은 $1$ 이하입니다. $T^2$ 하나가 대수적으로 독립이므로 (2)에 의해 $1$ 이상입니다. 생성원은 $T^2$과 $T^3$ 둘이지만 관계 $(T^2)^3 = (T^3)^2$이 있어서 크룰 차원은 $2$가 아닙니다.
:::

:::counterexample[독립인 원소를 더 늘릴 수 없어도 정규화는 아닐 수 있다]
$A = k[X, Y]/(XY - 1)$에서 $x$ 하나는 $k$ 위에서 대수적으로 독립이고, $\operatorname{kdim} A = 1$이므로 (2)에 의해 둘째 원소를 더할 수 없습니다. 그러나 $y$는 $k[x]$ 위에서 정수적이 아니므로 $x$는 뇌터 정규화가 아닙니다. 길이가 맞는 것만으로는 유한 확대라는 조건을 얻지 못합니다.
:::

:::counterexample[유한생성이 아닌 대수]
유리식의 체 $k(X)$는 가환 $k$-대수이고 $X$ 하나가 대수적으로 독립이지만, 체이므로 크룰 차원은 $0$입니다. (2)에서 $A$가 유한생성이라는 가정을 뺄 수 없습니다. (4)도 $k[X] \subseteq k(X)$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[k[X, Y] 의 원소 X + Y, XY, X² + Y² 은 k 위에서 대수적으로 독립인가?]
아닙니다. $\operatorname{kdim} k[X, Y] = 2$이므로 (2)에 의해 원소 셋은 대수적으로 독립일 수 없습니다. 실제로 $X^2 + Y^2 = (X + Y)^2 - 2XY$라는 관계가 있습니다.
:::

:::check[(2)의 증명에서 A 가 유한생성이라는 것은 어디에 쓰이는가?]
뇌터 정규화가 있다는 데, 그래서 $A$가 $k[y_1, \dots, y_d]$ 위에서 유한 개의 $w_j$로 생성된다는 데 쓰입니다. 그 덕분에 $w_iw_j$를 다시 쓰는 다항식 $c_{ijl}$이 유한 개이고, 차수를 모두 누르는 수 $e$를 잡을 수 있습니다.
:::
