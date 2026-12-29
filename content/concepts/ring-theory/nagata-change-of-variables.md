---
title: 거듭제곱을 더해 모닉으로 만들기
title_en: Making a Polynomial Monic by Adding Powers
aliases: [나가타의 변수 변환, 거듭제곱 변수 변환, Nagata's change of variables, Nagata's trick, change of variables]
kind: theorem
field: ring-theory
msc: ["13B25", "13F20"]
level: undergrad
summary: 체 위의 영이 아닌 다항식은, 앞의 부정원마다 마지막 부정원의 큰 거듭제곱을 더하는 대입으로 마지막 부정원에 대하여 모닉인 다항식의 상수배가 된다. 그래서 상수가 아닌 다항식 하나로 나눈 환은 부정원이 하나 적은 다항식환 위의 유한 확대이다.
requires: [field, quotient-ring, homomorphism-through-a-quotient-ring, division-theorem, exponent-vectors, degree-of-a-polynomial, division-algorithm-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, independence-and-basis-of-modules, integral-element-over-a-ring, finitely-generated-algebra]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Noether normalization, Lemma 051M, algebra.tex:27945–27978; Lemma 051N, algebra.tex:27980–28012; Lemma 00OX, algebra.tex:28014–28040"
    checked: original
    note: "출처는 지수 e_1 ≫ e_2 ≫ … ≫ e_{n−1} 을 충분히 크게 잡는다고 하고, 유한 개의 지수 벡터에서 무게가 서로 다르게 되는 것을 Lemma 051M 으로 보인다. 이 항목은 지수를 N 의 거듭제곱으로 고정하고 N 진법의 자리 숫자가 하나로 정해진다는 것을 쓴다. 출처의 Lemma 051N 은 아무 환 위의 다항식을 다루어 최고차계수가 g 의 계수 가운데 하나라고 말하고, 이 항목은 체 위로 좁혀 모닉으로 만든다. (4)는 Lemma 00OX 에 해당한다. 출처는 y_i 들로 만든 부분환 위에서 몫환이 유한이라는 것까지 말하고, 이 항목은 다항식환에서 오는 준동형이 단사라는 것과 기저를 함께 적었다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/NoetherNormalization.lean, 머리말 14–60; T1 81–91; varChange 93–94; sum_r_mul_ne 96–103; leadingCoeff_finSuccEquiv_varChange 132–148; varChange_leadingCoeff_isUnit 152–177"
    checked: original
    note: "지수를 f 의 전차수에 2 를 더한 수 up 의 거듭제곱으로 잡는 것, 서로 다른 지수 벡터의 무게가 다르다는 것을 up 진법의 자리 숫자에서 얻는 것(sum_r_mul_ne), 최고차계수가 가역원이라는 결론이 이 항목과 같다. 형식화는 첫째 부정원을 남기고, 이 항목은 마지막 부정원을 남긴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n \ge 1$이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 받침 $\operatorname{supp}$는 그 항목의 것, 지수 벡터는 [[exponent-vectors|지수 벡터]]의 것이다. $X_n$에 대하여 모닉이라는 말과 차수 $\deg_n$은 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 것이고, 다항식에 다항식을 대입하는 것은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 것이다. $N$이 자연수일 때 지수 벡터 $\alpha$에 대하여
$$
w(\alpha) = \alpha_n + \sum_{i=1}^{n-1} \alpha_i N^i
$$
으로 둔다($n = 1$이면 $w(\alpha) = \alpha_1$이다). 다음이 성립한다.

1. (대입) $1 \le i \le n - 1$일 때 $X_i$를 $X_i + X_n^{N^i}$으로, $X_n$을 $X_n$으로 보내고 상수 다항식을 움직이지 않는 환 준동형 $\sigma : P \to P$가 하나뿐이다. $\sigma$는 환 동형사상이고, 그 역은 $X_i$를 $X_i - X_n^{N^i}$으로, $X_n$을 $X_n$으로 보낸다.
2. (모닉이 된다) $f \in P$, $f \ne 0$이고, 모든 $\alpha \in \operatorname{supp} f$와 모든 $i \in \{1, \dots, n\}$에서 $\alpha_i < N$이라 하자. $w$는 $\operatorname{supp} f$ 위에서 단사이다. $w(\alpha)$가 가장 큰 $\alpha \in \operatorname{supp} f$를 $\alpha^*$이라 하고 $e = w(\alpha^*)$, $c = \operatorname{coef}_{\alpha^*}(f)$라 하면, $X_n$에 대하여 모닉이고 $\deg_n g = e$인 $g \in P$가 있어 $\sigma(f) = cg$이다.
3. (상수가 아닐 때) (2)에서 $f$가 상수 다항식이 아니면 $e \ge 1$이다.
4. (몫환) (2)에서 $f$가 상수 다항식이 아니라 하자. $A = P/fP$라 하고 $x_i = X_i + fP$, $1 \le i \le n - 1$일 때 $y_i = x_i - x_n^{N^i}$이라 하자. $A$는 $1 \ne 0$인 가환환이고, $Y_i$를 $y_i$로 보내는 $k$-대수 준동형([[finitely-generated-algebra|유한생성 대수]]의 것이다) $k[Y_1, \dots, Y_{n-1}] \to A$는 단사이다. $C = k[y_1, \dots, y_{n-1}]$이라 하면 $1, x_n, \dots, x_n^{e-1}$은 $C$-가군 $A$의 [[independence-and-basis-of-modules|기저]]이다. 특히 $A$는 $C$의 [[integral-element-over-a-ring|유한 확대]]이다. 여기서 $k[Y_1, \dots, Y_{n-1}]$은 부정원을 $Y_1, \dots, Y_{n-1}$로 쓴 다항식환이다.
:::

:::english
Let $k$ be a field, $n \ge 1$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. The support $\operatorname{supp}$ is as in that item, and exponent vectors are as in exponent vectors. "Monic in $X_n$" and the degree $\deg_n$ are as in (6) of separating one indeterminate, and substitution of polynomials into polynomials is as in (8) of the substitution homomorphism in several variables. For a natural number $N$ and an exponent vector $\alpha$ put
$$
w(\alpha) = \alpha_n + \sum_{i=1}^{n-1} \alpha_i N^i
$$
(for $n = 1$ this is $w(\alpha) = \alpha_1$). The following hold.

1. (The substitution) There is exactly one ring homomorphism $\sigma : P \to P$ which sends $X_i$ to $X_i + X_n^{N^i}$ for $1 \le i \le n - 1$, sends $X_n$ to $X_n$ and fixes the constant polynomials. It is a ring isomorphism, and its inverse sends $X_i$ to $X_i - X_n^{N^i}$ and $X_n$ to $X_n$.
2. (It becomes monic) Let $f \in P$, $f \ne 0$, and suppose that $\alpha_i < N$ for all $\alpha \in \operatorname{supp} f$ and all $i \in \{1, \dots, n\}$. Then $w$ is injective on $\operatorname{supp} f$. Let $\alpha^*$ be the $\alpha \in \operatorname{supp} f$ with the largest $w(\alpha)$, and put $e = w(\alpha^*)$ and $c = \operatorname{coef}_{\alpha^*}(f)$. Then there is $g \in P$, monic in $X_n$ with $\deg_n g = e$, such that $\sigma(f) = cg$.
3. (Nonconstant case) If $f$ in (2) is not a constant polynomial, then $e \ge 1$.
4. (The quotient ring) Suppose that $f$ in (2) is not a constant polynomial. Put $A = P/fP$, $x_i = X_i + fP$, and $y_i = x_i - x_n^{N^i}$ for $1 \le i \le n - 1$. Then $A$ is a commutative ring with $1 \ne 0$, and the homomorphism of $k$-algebras $k[Y_1, \dots, Y_{n-1}] \to A$ sending $Y_i$ to $y_i$ is injective. With $C = k[y_1, \dots, y_{n-1}]$, the elements $1, x_n, \dots, x_n^{e-1}$ form a basis of the $C$-module $A$. In particular $A$ is a finite extension of $C$. Here $k[Y_1, \dots, Y_{n-1}]$ is the polynomial ring whose indeterminates are written $Y_1, \dots, Y_{n-1}$.
:::

## 직관

$XY - 1 = 0$은 $X$에 관해서도 $Y$에 관해서도 모닉이 아닙니다. 쌍곡선을 $X$축 방향으로 내려다보면 $X = 0$ 위에 점이 없는 것이 그 표시입니다. 그런데 좌표를 조금 비틀면 사정이 달라집니다. $X$를 $X + Y^2$으로 바꾸면 $(X + Y^2)Y - 1 = Y^3 + XY - 1$이 되어 $Y$에 관하여 모닉이고, 복소수 위에서 생각하면 이제는 새 $X$의 값마다 $Y$의 해가 있습니다.

문제는 한 번의 비틀기로 모든 항이 서로 지워지지 않게 하는 것입니다. 항 $X^\alpha$에 대입하면 $X_n$만의 거듭제곱 $X_n^{w(\alpha)}$이 하나 나오고 나머지는 $X_n$의 차수가 그보다 낮습니다. $w(\alpha)$는 $\alpha_{n-1} \cdots \alpha_1 \alpha_n$을 $N$진법의 자리 숫자로 읽은 수입니다. 자리 숫자가 모두 $N$보다 작으면 서로 다른 $\alpha$는 서로 다른 수를 주므로, 가장 큰 거듭제곱은 단 하나의 항에서만 나옵니다.

체의 원소가 무한히 많으면 $X_i$를 $X_i + \lambda_i X_n$으로 바꾸는 일차식의 대입으로도 같은 일을 할 수 있습니다. 거듭제곱을 쓰는 대입은 유한체에서도 됩니다.

## 증명

:::idea
항마다 대입한 결과의 $X_n$에 대한 차수를 $N$진법으로 읽어 서로 다르게 만들고, 모닉 다항식으로 나누는 나눗셈 정리로 몫환의 기저를 얻는다.
:::

:::hint
(2) $X_i + X_n^{N^i}$은 $X_n$에 대하여 모닉이고, 모닉의 곱은 모닉입니다. 항 $X^\alpha$의 상의 차수는 무엇일까요?
:::

:::hint
(4) 먼저 $\sigma$로 $P/fP$를 $P/gP$로 옮기고, 거기서 $X_n$에 관한 나눗셈을 하세요.
:::

:::proof
$B = k[X_1, \dots, X_{n-1}]$이라 하고, $\operatorname{sep} : P \to B[X]$를 부정원 하나 떼어 내기의 (3)의 환 동형사상이라 하자. 그것은 $i \le n - 1$일 때 $X_i$를 상수 다항식 $X_i$로, $X_n$을 $X$로 보내고, 같은 항목의 (6)의 (ii)에 의해 $h \ne 0$이면 $\deg_n h = \deg(\operatorname{sep} h)$이며 $h$가 $X_n$에 대하여 모닉인 것은 $\operatorname{sep} h$가 모닉인 것과 같다.

**1.** 여러 변수의 대입 준동형의 (8)의 (i)에 의해 그런 $\sigma$가 있고, 같은 항목의 (6)에 의해 하나뿐이다. 마찬가지로 $X_i$를 $X_i - X_n^{N^i}$으로, $X_n$을 $X_n$으로 보내고 상수를 움직이지 않는 환 준동형 $\tau$가 있다. $\sigma \circ \tau$와 $\tau \circ \sigma$는 상수와 모든 $X_i$를 움직이지 않으므로 같은 항목의 (6)에 의해 항등함수이다.

**2.** (단사) $n = 1$이면 분명하다. $\alpha, \beta \in \operatorname{supp} f$이고 $w(\alpha) = w(\beta)$라 하자. 다음을 $m$에 관한 귀납법으로 보이면 된다: $u_0, \dots, u_m$과 $v_0, \dots, v_m$이 $0$ 이상 $N - 1$ 이하인 정수이고 $\sum_{i=0}^{m} u_i N^i = \sum_{i=0}^{m} v_i N^i$이면 모든 $i$에서 $u_i = v_i$이다. $m = 0$이면 분명하다. $m \ge 1$이면 양변은
$$
\begin{aligned}
&u_0 + N\sum_{i=1}^{m} u_i N^{i-1} \\
&\quad = v_0 + N\sum_{i=1}^{m} v_i N^{i-1}
\end{aligned}
$$
이므로 [[division-theorem|나눗셈 정리]]의 나머지와 몫의 유일성에 의해 $u_0 = v_0$이고 두 합이 같다. 귀납 가정으로 나머지도 같다. 이것을 $u_0 = \alpha_n$, $u_i = \alpha_i$($1 \le i \le n - 1$)와 $\beta$에 쓴다.

(모닉) $\alpha \in \operatorname{supp} f$라 하자. $\sigma(X^\alpha) = \prod_{i=1}^{n-1}(X_i + X_n^{N^i})^{\alpha_i} \cdot X_n^{\alpha_n}$이다. $N^i \ge 1$이므로 $\operatorname{sep}(X_i + X_n^{N^i}) = X^{N^i} + X_i$는 차수가 $N^i$인 모닉 다항식이고, $\operatorname{sep} X_n = X$는 차수가 $1$인 모닉 다항식이다. [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 모닉 다항식의 곱은 모닉이고 차수는 더해지므로, $\operatorname{sep} \sigma(X^\alpha)$는 차수가 $w(\alpha)$인 모닉 다항식이다.
$$
\begin{aligned}
&\operatorname{sep} \sigma(f) \\
&\quad = \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, \operatorname{sep} \sigma(X^\alpha)
\end{aligned}
$$
에서 $\alpha \ne \alpha^*$인 항은 차수가 $e$보다 작고 $\alpha = \alpha^*$인 항은 차수가 $e$이고 최고차계수가 $c$이다. 따라서 $\operatorname{sep} \sigma(f)$는 차수가 $e$이고 최고차계수가 $c$이다. $c \in k$는 $0$이 아니므로 $g = c^{-1}\sigma(f)$로 두면 $\operatorname{sep} g$는 차수가 $e$인 모닉 다항식이다.

**3.** $f$가 상수가 아니므로 $\alpha \ne \mathbf{0}$인 $\alpha \in \operatorname{supp} f$가 있다. $N \ge 1$이므로 $w(\alpha) \ge \sum_{i=1}^{n} \alpha_i \ge 1$이고 $e \ge w(\alpha)$이다.

**4.** $G = \operatorname{sep} g \in B[X]$라 하자. 차수가 $e \ge 1$인 모닉 다항식이다. $\sigma(f) = cg$이고 $c$는 가역원이므로 $\sigma(fP) = gP$이고, 따라서 $\operatorname{sep} \circ \sigma$는 $fP$를 $GB[X]$로 보낸다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (4)를 이 동형사상과 그 역에 쓰면 환 동형사상
$$
\Phi : A \to B[X]/GB[X]
$$
를 얻고, 이것은 $h + fP$를 $\operatorname{sep}\sigma(h) + GB[X]$로 보낸다. $\xi = X + GB[X]$라 하면 $\Phi(x_n) = \xi$이다. $i \le n - 1$이면 $\sigma(X_i - X_n^{N^i}) = X_i$이므로 $\Phi(y_i)$는 상수 다항식 $X_i \in B$의 잉여류이다. 따라서 $b = b(X_1, \dots, X_{n-1}) \in B$에 대하여 $\Phi(b(y_1, \dots, y_{n-1})) = b + GB[X]$이다.

$G$는 모닉이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 모든 $h \in B[X]$는 $h = qG + r$이고 $r = 0$이거나 $\deg r < e$인 $q, r \in B[X]$로 꼭 한 가지로 쓰인다. 그러므로 $B[X]/GB[X]$의 모든 원소는 $b_0, \dots, b_{e-1} \in B$에 대한
$$
\sum_{j=0}^{e-1} (b_j + GB[X])\,\xi^j
$$
꼴이고, 이 $b_j$들은 하나로 정해진다($r$과 $r'$의 잉여류가 같으면 $r - r'$은 $0$이거나 차수가 $e$보다 작은 $G$의 배수이므로 나머지의 유일성에 의해 $0$이다). $\Phi^{-1}$로 옮기면 $A$의 모든 원소는 $b_j \in B$에 대하여
$$
\sum_{j=0}^{e-1} b_j(y_1, \dots, y_{n-1})\, x_n^j
$$
꼴로 꼭 한 가지로 쓰인다. $1 = X^0$의 잉여류는 $e \ge 1$이므로 $0$이 아니고, $A$는 $1 \ne 0$인 [[quotient-ring|가환환]]이다. $b_1 = \dots = b_{e-1} = 0$인 경우를 보면 $b(y_1, \dots, y_{n-1}) = 0$인 $b \in B$는 $0$뿐이므로 $k[Y_1, \dots, Y_{n-1}] \to A$는 단사이다. 계수 $b_j(y_1, \dots, y_{n-1})$은 $C$의 원소 전체를 돌므로 $1, x_n, \dots, x_n^{e-1}$은 $C$-가군 $A$의 기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)).
:::

## 예시와 반례

:::example[원소가 둘인 체 위에서 확인하기]
$k = \mathbb{Z}_2$이고 $f = X_1^2X_2 + X_1X_2^2$이라 합시다. 지수가 모두 $2$ 이하이므로 $N = 3$으로 둘 수 있고 $w(\alpha) = \alpha_2 + 3\alpha_1$입니다. 두 항의 무게는 $w(2, 1) = 7$과 $w(1, 2) = 5$입니다. $X_1$에 $X_1 + X_2^3$을 대입하면
$$
\begin{aligned}
\sigma(f) &= (X_1^2 + X_2^6)X_2 \\
&\quad + (X_1 + X_2^3)X_2^2 \\
&= X_2^7 + X_2^5 \\
&\quad + X_1X_2^2 + X_1^2X_2
\end{aligned}
$$
이고, $X_2$에 대하여 모닉이며 차수는 $7$입니다.
:::

:::example[쌍곡선의 환]
$f = X_1X_2 - 1$이면 $N = 2$, $w(1, 1) = 3$이고 $\sigma(f) = X_2^3 + X_1X_2 - 1$입니다. (4)에 의해 $A = k[X_1, X_2]/(X_1X_2 - 1)$은 $y = x_1 - x_2^2$의 다항식환 $k[y]$ 위에서 $1, x_2, x_2^2$을 기저로 갖는 자유 가군입니다. $x_2$는 관계식 $x_2^3 + yx_2 - 1 = 0$을 만족합니다.
:::

:::counterexample[N 이 지수보다 크지 않을 때]
$f = X_1 - X_2^2$에서 지수 $2$보다 크지 않은 $N = 2$를 쓰면 $w(1, 0) = 2 = w(0, 2)$로 두 무게가 같습니다. 이때 $\sigma(f) = X_1 + X_2^2 - X_2^2 = X_1$이 되어 $X_2$가 사라지고, $X_2$에 대하여 모닉인 다항식의 상수배가 아닙니다. $N = 3$이면 $\sigma(f) = X_2^3 - X_2^2 + X_1$입니다.
:::

:::counterexample[계수가 체에 있지 않을 때]
$\mathbb{Z}[X_1]$의 $f = 2X_1$은 (2)와 같은 셈을 해도 최고차계수가 $2$이고, 정수로 나누어 모닉으로 만들 수 없습니다. $\mathbb{Z}[X_1]/(2X_1)$은 $\mathbb{Z}$-가군으로 유한생성도 아닙니다. $X_1$의 잉여류의 거듭제곱들을 법 $2$로 줄여 보면 $\mathbb{Z}_2[X_1]$의 단항식들이 되기 때문입니다.
:::

## 확인 질문

:::check[n = 1 이면 이 정리는 무엇을 말하는가?]
대입할 앞의 부정원이 없으므로 $\sigma$는 항등함수이고 $w(\alpha) = \alpha_1$입니다. (2)는 $f$를 최고차계수로 나누면 모닉이라는 말이고, (4)는 $\deg f = e \ge 1$일 때 $k[X_1]/(f)$가 $k$ 위에서 $1, x_1, \dots, x_1^{e-1}$을 기저로 갖는다는 말입니다.
:::

:::check[(4)의 기저의 원소 개수 e 는 f 만으로 정해지는가?]
아닙니다. $N$에도 달려 있습니다. $f = X_1$, $n = 2$에서 $N = 2$이면 $e = 2$이고 $N = 3$이면 $e = 3$입니다. 바뀌는 것은 부분환 $C$이고, $A$는 그대로입니다. $f = X_1$이면 $A \cong k[X_2]$이고 $C$는 $k[x_2^N]$입니다.
:::
