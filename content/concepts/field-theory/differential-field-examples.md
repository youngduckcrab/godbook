---
title: 미분체의 예
title_en: Examples of Differential Fields
aliases: [유리함수체의 상수, 미분체의 자기동형의 예, examples of differential fields, constants of the rational function field]
kind: proposition
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 유리함수체에 변수의 미분을 1 로 둔 미분체의 상수는 밑체의 원소뿐이다. 상수를 새로 붙인 미분체, 제곱근을 붙인 미분체의 상수도 구한다. 표수가 소수이면 대수적인 원소와 유한 확대에 관한 정리가 성립하지 않는 예가 있다.
requires: [derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, derivation-on-a-finite-extension, differential-homomorphism, characteristic-of-a-ring, extension-field, formal-derivative, simple-algebraic-extension]
proof: full
sources:
  - ref: singer-differential-galois
    loc: "1.2절 What is a Linear Differential Equation?, Examples 1.2.2, p.3"
    checked: original
    note: "출처는 미분환과 미분체의 예를 증명 없이 늘어놓는다. 이 항목은 유리함수체의 상수를 구하고, 대수적 확대와 표수가 소수인 경우의 예를 함께 증명한다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/FieldTheory/Differential/Basic.lean:49 (logDeriv_pow)"
    checked: original
    note: "(3)의 (i)은 거듭제곱의 로그 미분의 식을 거꾸로 읽은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 확대체, 로그 미분은 [[derivation-of-a-ring|환의 미분]], $\operatorname{Const}$는 [[differential-constants|미분 상수]], 유리함수체와 $K(t)$는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], 미분 준동형과 미분 동형사상은 [[differential-homomorphism|미분체의 준동형]]의 것이다. 표수는 [[characteristic-of-a-ring|환의 표수]]이고, 유한 확대와 차수 $[L : K]$는 [[extension-field|확대체]]의 것이다. 아래의 유리함수체에 주는 미분은 유리함수체의 미분의 (4)로 정한다. 아무 체에나 영함수인 미분을 주면 미분체이고 모든 원소가 상수이다. "$k$의 원소를 상수로 둔다"는 것은 $k$에 이 미분을 준다는 뜻이다.

1. (변수의 미분이 $1$인 유리함수체) $k$가 표수가 $0$인 체이고 $k(z)$가 $k$ 위의 $z$의 유리함수체라 하자. $k$의 원소를 상수로 두고 $z' = 1$로 정하면 $\operatorname{Const}(k(z)) = k$이다.
2. (상수를 새로 붙인 유리함수체) $K$가 미분체이고 $C = \operatorname{Const}(K)$이며 $K(t)$가 $K$ 위의 $t$의 유리함수체라 하자. $t' = 0$으로 정하면 $\operatorname{Const}(K(t)) = C(t)$이다.
3. (거듭제곱근)
   - (i) $K$가 표수가 $0$인 미분체이고 $L$이 $K$의 미분 확대체이며 $n$이 자연수라 하자. $a \in K$, $a \ne 0$이고 $w \in L$이 $w^n = a$이면 $w \ne 0$이고 $\dfrac{w'}{w} = \dfrac{1}{n} \cdot \dfrac{a'}{a}$이다.
   - (ii) $k$가 표수가 $0$인 체이고 $L = k(w)$가 $k$ 위의 $w$의 유리함수체라 하자. $k$의 원소를 상수로 두고 $w' = \dfrac{1}{2w}$로 정하고 $z = w^2$으로 두면, $k(z)$는 $k$ 위의 $z$의 유리함수체이고 $z' = 1$이며, $L = k(z)(w)$이고 $[L : k(z)] = 2$이며 $\operatorname{Const}(L) = k$이다.
4. (표수가 소수인 경우) $F$가 표수가 소수 $p$인 체이고 $L = F(w)$가 $F$ 위의 $w$의 유리함수체라 하자. $F$의 원소는 상수로 둔다.
   - (i) $w' = 1$로 정하면 $w^p$은 상수이고 $w$는 상수가 아니다. 따라서 $w$는 $\operatorname{Const}(L)$ 위에서 대수적이지만 상수가 아니다.
   - (ii) $K = F(w^p)$은 $F$ 위의 $w^p$의 유리함수체이고 $L$은 $K$의 유한 확대이다. $F$의 원소를 상수로 두고 $(w^p)' = 1$로 정한 $K$의 미분은 $L$의 미분으로 늘어나지 않는다. $K$의 영함수인 미분은 $h \in L$마다 $w' = h$인 $L$의 미분으로 늘어난다.
5. (유리함수체의 자기 준동형) $k(z)$가 (1)의 미분체라 하자. $k$의 원소를 고정하는 환 준동형 $\sigma : k(z) \to k(z)$가 미분 준동형인 것은 정확히 $\sigma(z) = z + c$인 $c \in k$가 있을 때이다. $c \in k$마다 그런 $\sigma$가 정확히 하나 있고 미분 동형사상이다. $c \in k$가 $0$도 $1$도 아니면, $k$의 원소를 고정하고 $z$를 $cz$로 보내는 환 동형사상 $k(z) \to k(z)$는 미분 준동형이 아니다.
:::

:::english
Differential fields, differential extension fields and logarithmic derivatives are those of derivations of a ring, $\operatorname{Const}$ is that of constants, fields of rational functions and $K(t)$ are those of derivations on a field of rational functions, and differential homomorphisms and isomorphisms have their usual meaning. The derivations given below to fields of rational functions are determined by (4) of that item. Any field with the zero function as derivation is a differential field all of whose elements are constants. "Let the elements of $k$ be constants" means that $k$ is given this derivation.

1. (Rational functions with the derivative of the variable equal to $1$) Let $k$ be a field of characteristic $0$ and $k(z)$ a field of rational functions in $z$ over $k$. If the elements of $k$ are constants and $z' = 1$, then $\operatorname{Const}(k(z)) = k$.
2. (Rational functions in a new constant) Let $K$ be a differential field, $C = \operatorname{Const}(K)$, and $K(t)$ a field of rational functions in $t$ over $K$. If $t' = 0$, then $\operatorname{Const}(K(t)) = C(t)$.
3. (Roots)
   - (i) Let $K$ be a differential field of characteristic $0$, $L$ a differential extension field of $K$, and $n$ a natural number. If $a \in K$, $a \ne 0$ and $w \in L$ satisfies $w^n = a$, then $w \ne 0$ and $\dfrac{w'}{w} = \dfrac{1}{n} \cdot \dfrac{a'}{a}$.
   - (ii) Let $k$ be a field of characteristic $0$ and $L = k(w)$ a field of rational functions in $w$ over $k$. Let the elements of $k$ be constants, $w' = \dfrac{1}{2w}$ and $z = w^2$. Then $k(z)$ is a field of rational functions in $z$ over $k$ with $z' = 1$, and $L = k(z)(w)$, $[L : k(z)] = 2$ and $\operatorname{Const}(L) = k$.
4. (Prime characteristic) Let $F$ be a field of prime characteristic $p$ and $L = F(w)$ a field of rational functions in $w$ over $F$. Let the elements of $F$ be constants.
   - (i) If $w' = 1$, then $w^p$ is a constant and $w$ is not. Hence $w$ is algebraic over $\operatorname{Const}(L)$ but is not a constant.
   - (ii) $K = F(w^p)$ is a field of rational functions in $w^p$ over $F$, and $L$ is a finite extension of $K$. The derivation of $K$ for which the elements of $F$ are constants and $(w^p)' = 1$ does not extend to a derivation of $L$. The zero derivation of $K$ extends, for every $h \in L$, to a derivation of $L$ with $w' = h$.
5. (Homomorphisms of the field of rational functions to itself) Let $k(z)$ be the differential field of (1). A ring homomorphism $\sigma : k(z) \to k(z)$ fixing the elements of $k$ is a differential homomorphism exactly when $\sigma(z) = z + c$ for some $c \in k$. For every $c \in k$ there is exactly one such $\sigma$, and it is a differential isomorphism. If $c \in k$ is neither $0$ nor $1$, the ring isomorphism $k(z) \to k(z)$ fixing the elements of $k$ and sending $z$ to $cz$ is not a differential homomorphism.
:::

## 직관

유리함수를 미분해서 $0$이 되면 상수함수라는 것은 미적분에서는 평균값 정리의 결과입니다. 여기서는 $k$가 아무 체이므로 평균값 정리를 쓸 수 없습니다. 대신 분모를 봅니다. 미분하면 분모 다항식의 차수가 내려간다는 것만으로 분모가 없었다는 결론을 얻습니다.

(4)는 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]에서 표수가 $0$이라고 가정한 까닭을 보여 줍니다. 표수가 $p$이면 $w^p$의 미분이 언제나 $0$이라, $w$를 $p$번 곱한 것은 멈춘 시계처럼 보입니다. $w$가 움직이는지는 $w^p$에서 알아낼 수 없습니다.

(5)에서 $z$를 $z + c$로 옮기는 것은 그래프를 옆으로 미는 일이고 기울기를 바꾸지 않습니다. $z$를 $cz$로 옮기는 것은 가로축의 눈금을 바꾸는 일이라 기울기에 $c$가 곱해집니다.

## 증명

:::idea
(1)과 (2)에서는 상수 $x$를 분수로 쓸 때 분모로 쓸 수 있는 모닉 다항식 가운데 차수가 가장 작은 것을 잡고 식을 미분한다. 모닉 다항식을 미분하면 차수가 내려가므로 분모의 미분이 $0$이어야 한다.
:::

:::hint
(1)에서 $b(z)x = a(z)$이고 $x' = 0$이면 $b'(z)x$는 어떤 원소입니까?
:::

:::hint
(3)의 (ii)에서 $L$의 상수를 $f + gw$, $f, g \in k(z)$로 쓰고 미분해 보세요. $g \ne 0$이면 $g^2z$가 상수라는 것을 얻습니다.
:::

:::proof
**2.** $C(t) \subseteq \operatorname{Const}(K(t))$는 $C$의 원소와 $t$가 상수이고 상수 전체가 부분체이기 때문이다. $x \in \operatorname{Const}(K(t))$라 하자. $b(t)x \in K[t]$인 $0$이 아닌 $b \in K[X]$가 있다. 그 가운데 차수가 가장 작은 것을 잡고 최고차계수로 나누어 $b$를 모닉으로 한다. $b(t)x = a(t)$, $a \in K[X]$라 하자. $t' = 0$이므로 유리함수체의 미분의 (4)에 의해 $b(t)' = b^{\delta}(t)$, $a(t)' = a^{\delta}(t)$이고, $x' = 0$이므로 미분하면
$$
b^{\delta}(t)\,x = a^{\delta}(t) \in K[t]
$$
이다. 환의 미분의 (5)의 (iii)에 의해 $b^{\delta}$는 $0$이거나 차수가 $b$보다 작다($\deg b = 0$이면 $b = 1$이고 $b^{\delta} = 0$이다). $b$의 차수가 가장 작으므로 $b^{\delta} = 0$이고, 따라서 $a^{\delta}(t) = 0$이며 $t$가 $K$ 위에서 대수적으로 독립이므로 $a^{\delta} = 0$이다. 곧 $a$와 $b$의 계수는 모두 $C$에 속하고 $x = a(t)b(t)^{-1} \in C(t)$이다.

**1.** $k \subseteq \operatorname{Const}(k(z))$는 정한 대로이다. $x$가 상수라 하고 위와 같이 차수가 가장 작은 모닉 $b \in k[X]$와 $b(z)x = a(z)$를 잡는다. 계수가 상수이고 $z' = 1$이므로 $b(z)' = b'(z)$, $a(z)' = a'(z)$이다($b'$, $a'$은 [[formal-derivative|형식적 도함수]]이다). 미분하면 $b'(z)x = a'(z) \in k[z]$이다. 형식적 도함수의 (1)에 의해 $b'$은 $0$이거나 차수가 $b$보다 작으므로 $b' = 0$이고, 표수가 $0$이므로 형식적 도함수의 (5)에 의해 $b$는 상수 다항식, 곧 $1$이다. 그러면 $x = a(z)$이고 $a'(z) = 0$이므로 $a' = 0$이고 $a$는 상수 다항식이다. 따라서 $x \in k$이다.

**3.** (i) $w = 0$이면 $a = 0$이므로 $w \ne 0$이다. 환의 미분의 (3)에 의해 $\frac{a'}{a} = n \cdot \frac{w'}{w}$이고, 표수가 $0$이므로 $n \cdot 1$로 나눌 수 있다.

(ii) $z' = 2ww' = 1$이다. $f \in k[X]$가 $f(z) = 0$이면 $f$에 $X^2$을 대입한 다항식의 $w$에서의 값이 $0$이므로 그 다항식이 $0$이고 $f = 0$이다. 따라서 $z$는 $k$ 위에서 대수적으로 독립이고 $k(z)$는 $z$의 유리함수체이다. $L$은 $k(z)$와 $w$를 포함하는 가장 작은 부분체이므로 $L = k(z)(w)$이다. $w \in k(z)$이면 $b(z)w = a(z)$이고 $b \ne 0$인 $a, b \in k[X]$가 있다. $w$에 관한 다항식으로 보면 왼쪽은 홀수 차수의 항만, 오른쪽은 짝수 차수의 항만 가지므로 둘 다 $0$이고, $b \ne 0$에 어긋난다. 그러므로 $w \notin k(z)$이고, $w$는 $X^2 - z$의 근이므로 $w$의 $k(z)$ 위의 차수는 $2$이다. [[simple-algebraic-extension|단순 대수적 확대]]의 (3)에 의해 $[L : k(z)] = 2$이고 $L$의 원소는 $f + gw$, $f, g \in k(z)$로 하나로 쓰인다.

$x = f + gw$가 상수라 하자. $w' = \frac{1}{2w} = \frac{w}{2z}$이므로
$$
0 = x' = f' + \Bigl(g' + \frac{g}{2z}\Bigr)w
$$
이고, $f' = 0$이며 $g' = -\frac{g}{2z}$이다. (1)에 의해 $f \in k$이다. $g \ne 0$이라 하자. $(g^2z)' = 2gg'z + g^2 = -g^2 + g^2 = 0$이므로 (1)에 의해 $g^2z = c \in k$이고 $c \ne 0$이다. $g = a(z)b(z)^{-1}$, $a, b \in k[X]$라 쓰면 $a^2X = cb^2$이다. 왼쪽의 차수는 홀수이고 오른쪽의 차수는 짝수이므로 모순이다. 따라서 $g = 0$이고 $x = f \in k$이다.

**4.** (i) $(w^p)' = p \cdot w^{p-1}w' = 0$이고 $w' = 1 \ne 0$이다. $w$는 상수를 계수로 하는 다항식 $X^p - w^p$의 근이다.

(ii) $f(w^p) = 0$이면 (3)의 (ii)와 같이 $f$에 $X^p$을 대입한 다항식이 $0$이고 $f = 0$이다. 따라서 $K$는 $w^p$의 유리함수체이고, 유리함수체의 미분의 (4)에 의해 $(w^p)' = 1$인 미분이 있다. $w$는 $K$ 위에서 $X^p - w^p$의 근이고 $L = K(w)$이므로 $L$은 $K$의 유한 확대이다. $L$의 어떤 미분에서도 $(w^p)' = p \cdot w^{p-1}w' = 0$이므로 $(w^p)' = 1$인 미분은 늘어나지 않는다. $h \in L$이면 $F$의 원소를 상수로 두고 $w' = h$인 $L$의 미분이 있고, 여기서 $w^p$이 상수이므로 $K$의 원소는 모두 상수이다.

**5.** $\sigma$는 $k$의 원소를 고정하므로 $\sigma(1) = 1$이다. $\sigma$가 미분 준동형이면 $\sigma(z)' = \sigma(z') = 1$이므로 $(\sigma(z) - z)' = 0$이고, (1)에 의해 $\sigma(z) - z \in k$이다. 거꾸로 $\sigma(z) = z + c$이면 $\sigma(z)' = 1 = \sigma(z')$이고 $k$의 원소에서도 조건이 성립한다. [[differential-homomorphism|미분체의 준동형]]의 (1)의 (iv)에 의해 조건을 만족하는 원소는 부분체를 이루고 $k$와 $z$를 가지므로 $k(z)$ 전체이다.

$c \in k$이고 $u = z + c$라 하자. $f(u) = 0$인 $f \in k[X]$에 대해 $X + c$를 대입한 다항식은 $0$이고, 여기에 다시 $X - c$를 대입하면 $f = 0$이다. $z = u - c$이므로 $k(u) = k(z)$이고 $k(z)$는 $u$의 유리함수체이기도 하다. 유리함수체의 미분의 (3)의 (ii)에 의해 $z$를 $u$로 보내는 $\sigma$가 정확히 하나 있고 환 동형사상이다. 앞의 문단에 의해 미분 동형사상이다.

$c \ne 0$이면 $cz$도 같은 까닭으로($\frac{1}{c}X$를 대입한다) $k(z)$는 $cz$의 유리함수체이고 $z$를 $cz$로 보내는 환 동형사상이 있다. $\sigma(z') = 1$이고 $\sigma(z)' = c$이므로 $c \ne 1$이면 미분 준동형이 아니다.
:::

## 예시와 반례

:::example[유리함수체에서 적분이 하나로 정해지는 정도]
(1)의 $k(z)$에서 $g' = \dfrac{1}{z^2}$인 $g$는 $-\dfrac{1}{z} + c$, $c \in k$뿐입니다. $-\dfrac{1}{z}$의 미분이 $\dfrac{1}{z^2}$이고, 미분이 같은 두 원소의 차는 상수이기 때문입니다.
:::

:::example[새 상수가 생기는 확대]
(2)에서 $K = \mathbb{Q}(z)$, $z' = 1$로 두고 $t' = 0$인 $K(t)$를 만들면 상수의 체는 $\mathbb{Q}$에서 $\mathbb{Q}(t)$로 커집니다. 같은 $K(t)$에 $t' = 1$인 미분을 주면 $(t - z)' = 0$이므로 $t - z$가 새 상수입니다. $K(t) = K(t - z)$이므로 (2)에 의해 상수의 체는 $\mathbb{Q}(t - z)$입니다. 이미 있는 적분 $z$를 한 번 더 붙이면 새 상수가 생기는 셈입니다.
:::

:::counterexample[미분 준동형이 아닌 자기동형]
(1)의 $k(z)$에서 $z$를 $\dfrac{1}{z}$로 보내고 $k$의 원소를 고정하는 환 동형사상을 $\sigma$라 합시다. $\sigma(z') = 1$이지만 $\sigma(z)' = -\dfrac{1}{z^2}$이므로 미분 준동형이 아닙니다. (5)에 의해서도 $\dfrac{1}{z} - z$가 $k$에 속하지 않으므로 그렇습니다.
:::

## 확인 질문

:::check[(1)의 미분체에서 z² + 1 과 로그 미분이 같은 원소는 무엇인가?]
$c(z^2 + 1)$, $c \in k$, $c \ne 0$입니다. 로그 미분이 같은 두 원소의 비는 상수이고, 상수는 $k$의 원소뿐입니다.
:::

:::check[(4)의 (i)의 미분체에서 w 의 p − 1 제곱은 어떤 원소의 미분인가?]
어느 원소의 미분도 아닙니다. $w$는 $K = F(w^p)$ 위에서 대수적이므로 $L$의 원소는 $c_i \in K$로 $\sum_{i=0}^{p-1} c_iw^i$의 꼴이고, $c_i$는 모두 상수입니다. 그 미분은 $\sum_{i=1}^{p-1} i \cdot c_iw^{i-1}$입니다. 이것이 $w^{p-1}$이면 분모를 없앤 뒤 $w$의 지수를 $p$로 나눈 나머지를 비교할 때 나머지가 $p - 1$인 항이 한쪽에만 있어 모순입니다. 표수가 $0$이면 $w^{p-1}$은 $\dfrac{w^p}{p}$의 미분입니다.
:::
