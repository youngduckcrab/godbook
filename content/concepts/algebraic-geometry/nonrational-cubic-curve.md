---
title: 유리곡선이 아닌 삼차곡선
title_en: A Cubic Curve That Is Not Rational
aliases: [유리 다양체가 아닌 삼차곡선, 유리함수로 매개화할 수 없는 곡선, 르장드르 꼴의 삼차곡선, 네 제곱 보조정리, nonrational cubic curve, Legendre form, smooth cubic is not rational, four squares lemma for polynomials]
kind: theorem
field: algebraic-geometry
msc: ["14H52", "14E08"]
level: undergrad
summary: 표수가 2 가 아닌 대수적으로 닫힌 체 위에서, 서로 다른 세 근을 갖는 삼차다항식 c 에 대한 곡선 Y² = c(X) 는 유리함수로 매개화할 수 없고 유리 다양체가 아니다. 증명은 네 일차결합이 모두 제곱인 두 다항식이 상수뿐이라는 사실을 차수를 줄이며 보이는 것이다.
requires: [function, field, integral-domain, characteristic-of-a-ring, algebraically-closed-field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, divisibility-in-integral-domains, field-of-fractions, integrally-closed-domain, polynomial-ring-in-several-variables, separating-one-indeterminate, algebraic-set, zariski-topology, irreducible-topological-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, function-field-of-an-affine-variety, rational-maps-of-affine-varieties, rational-variety-examples]
proof: full
sources:
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Introduction (p.1)"
    checked: original
    note: "출처는 다중종수(plurigenera)를 써서 매끄러운 사영 평면 삼차곡선이 유리 다양체가 아님을 말한다. 이 항목은 아핀 곡선 Y² = c(X) 를 다루고, 다중종수를 쓰지 않고 다항식의 차수를 줄이는 방법으로 증명한다. (1)–(6)의 증명은 직접 구성했다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $k[T]$는 [[polynomial-ring|다항식환]]이고 $k(T)$는 그 [[field-of-fractions|분수체]]이다. $k[T]$의 원소가 **제곱**이라는 것은 $k[T]$의 어떤 원소의 제곱과 같다는 뜻이다. $0$도 제곱이다.

1. (네 일차결합이 제곱일 때) $p, q \in k[T]$가 $k$에서 공통인 근을 갖지 않는다고 하자. $(\alpha_1, \beta_1), \dots, (\alpha_4, \beta_4) \in k^2$의 어느 서로 다른 두 번호 $i$, $j$에서도 $\alpha_i\beta_j \ne \alpha_j\beta_i$이고, $1 \le i \le 4$인 모든 $i$에서 $\alpha_i p + \beta_i q$가 제곱이면, $p$와 $q$는 상수이다.
2. (유리함수 해) $\lambda \in k$이고 $\lambda \ne 0$, $\lambda \ne 1$이라 하자. $f, g \in k(T)$가
   $$
   g^2 = f(f - 1)(f - \lambda)
   $$
   를 만족하면 $f$와 $g$는 $k$의 원소이다.

아래에서 $\lambda$는 (2)와 같고 $E = \mathbf{Z}(Y^2 - X(X - 1)(X - \lambda)) \subseteq k^2$이다. 유리사상과 유리 다양체는 [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 것이다.

3. (기약) $Y^2 - X(X - 1)(X - \lambda)$는 $k[X, Y]$의 [[divisibility-in-integral-domains|기약원]]이고 $E$는 [[irreducible-topological-space|기약]]이다.
4. (공간에서 오는 유리사상은 상수) $d \ge 0$이고 $\varphi : k^d \dashrightarrow E$가 유리사상이면, $\varphi$의 두 좌표는 $k$의 원소이다. 곧 $\varphi$의 상은 한 점이다.
5. (유리 다양체가 아니다) $E$는 유리 다양체가 아니다. 따라서 어떤 $d \ge 0$에서도 $k(E)$는 $k$ 위에서 $k(X_1, \dots, X_d)$와 동형이 아니고, $E$는 $k^d$와 동형이 아니다.
6. (서로 다른 세 근) $c \in k[X]$의 차수가 $3$이고 $c$가 $k$에서 서로 다른 세 근 $e_1, e_2, e_3$을 갖는다고 하자. $\lambda = (e_3 - e_1)(e_2 - e_1)^{-1}$로 두면 $\lambda \ne 0$, $\lambda \ne 1$이고 $\mathbf{Z}(Y^2 - c)$는 이 $\lambda$에 대한 $E$와 동형이다. 따라서 $\mathbf{Z}(Y^2 - c)$는 기약이고 유리 다양체가 아니며, $k^d$에서 $\mathbf{Z}(Y^2 - c)$로의 유리사상의 상은 한 점이다.
:::

:::english
Let $k$ be an algebraically closed field whose characteristic is not $2$. Let $k[T]$ be the polynomial ring and $k(T)$ its field of fractions. An element of $k[T]$ is called a **square** if it equals the square of some element of $k[T]$. The element $0$ is also a square.

1. (Four linear combinations that are squares) Let $p, q \in k[T]$ have no common root in $k$. Suppose that for $(\alpha_1, \beta_1), \dots, (\alpha_4, \beta_4) \in k^2$ we have $\alpha_i\beta_j \ne \alpha_j\beta_i$ for any two different indices $i$, $j$, and that $\alpha_i p + \beta_i q$ is a square for all $i$ with $1 \le i \le 4$. Then $p$ and $q$ are constants.
2. (Solutions in rational functions) Let $\lambda \in k$ with $\lambda \ne 0$ and $\lambda \ne 1$. If $f, g \in k(T)$ satisfy
   $$
   g^2 = f(f - 1)(f - \lambda),
   $$
   then $f$ and $g$ are elements of $k$.

Below, $\lambda$ is as in (2) and $E = \mathbf{Z}(Y^2 - X(X - 1)(X - \lambda)) \subseteq k^2$. Rational maps and rational varieties are those of the item on rational maps.

3. (Irreducible) $Y^2 - X(X - 1)(X - \lambda)$ is an irreducible element of $k[X, Y]$, and $E$ is irreducible.
4. (Rational maps from a space are constant) If $d \ge 0$ and $\varphi : k^d \dashrightarrow E$ is a rational map, then the two coordinates of $\varphi$ are elements of $k$. That is, the image of $\varphi$ is one point.
5. (Not a rational variety) $E$ is not a rational variety. Hence for no $d \ge 0$ is $k(E)$ isomorphic over $k$ to $k(X_1, \dots, X_d)$, and $E$ is not isomorphic to $k^d$.
6. (Three different roots) Let $c \in k[X]$ have degree $3$ and three different roots $e_1, e_2, e_3$ in $k$. Put $\lambda = (e_3 - e_1)(e_2 - e_1)^{-1}$. Then $\lambda \ne 0$ and $\lambda \ne 1$, and $\mathbf{Z}(Y^2 - c)$ is isomorphic to the set $E$ for this $\lambda$. Hence $\mathbf{Z}(Y^2 - c)$ is irreducible and is not a rational variety, and the image of any rational map from $k^d$ to $\mathbf{Z}(Y^2 - c)$ is one point.
:::

## 직관

원은 유리함수 두 개로 한 바퀴를 거의 다 그릴 수 있습니다. 이 정리는 $y^2 = x(x - 1)(x - \lambda)$에서는 그런 일이 조금도 되지 않는다고 말합니다. 곡선의 일부만이라도 유리함수로 따라 움직일 수 없고, 유리함수로 쓴 점은 제자리에 서 있습니다.

증명은 끝없이 내려가는 계단을 생각하는 것과 같습니다. 매개식이 있다고 하고 그 분자와 분모를 보면, 서로 겹치지 않는 네 다항식이 모두 제곱이어야 합니다. 그 제곱근들로 다시 네 제곱을 만들 수 있는데, 이번에는 차수가 절반입니다. 차수는 음이 아닌 정수이므로 계단은 바닥에 닿고, 바닥에는 상수만 있습니다.

네 개라는 수가 중요합니다. 삼차식의 세 근과 분모, 이렇게 넷입니다. 두 근이 겹치면 넷이 셋으로 줄고 내려가는 계단이 끊어집니다. 실제로 그때는 곡선을 매개화할 수 있습니다.

## 증명

:::idea
(1)은 $p$와 $q$의 차수 가운데 큰 것에 대한 귀납법이다. 일차결합을 새로 잡아 네 제곱을 $u^2$, $v^2$, $u^2 - v^2$, $u^2 - \mu^2v^2$ 꼴로 만들면 $u \pm v$와 $u \pm \mu v$가 다시 네 제곱이다. (2)는 분모를 없애 (1)로 보낸다. (4)는 두 점을 지나는 직선으로 $\varphi$를 제한하여 한 변수로 줄인다.
:::

:::hint
$u$와 $v$에 공통인 근이 없고 $(u - v)(u + v)$가 $0$이 아닌 제곱이라 합시다. $u - v$의 근 하나가 $u + v$의 근도 될 수 있나요? 그러면 $u - v$의 근의 중복도에 대하여 무엇을 알 수 있나요?
:::

:::proof
$k[T]$의 $0$이 아닌 원소는 상수와 일차식 $T - r$들의 곱이고, $k$의 원소는 모두 $k$에서 제곱근을 갖는다. 따라서 $0$이 아닌 $h \in k[T]$가 제곱인 것은 정확히 $h$의 근의 중복도가 모두 짝수일 때이고, 다음이 성립한다. 둘씩 공통인 근이 없는 다항식 몇 개의 곱이 $0$이 아닌 제곱이면 그 다항식은 모두 제곱이다. $(\dagger)$

**1의 증명.** $N$을 $p$와 $q$의 차수 가운데 큰 것이라 하자($0$의 차수는 $0$으로 센다. $p$와 $q$가 모두 $0$이면 공통인 근이 있으므로 이 경우는 없다). $N$에 대한 귀납법을 쓴다. $N \ge 1$이고 큰 차수가 $N$보다 작은 두 다항식에 대하여 (1)이 성립한다고 하고 모순을 보이자.

$p_1 = \alpha_1p + \beta_1q$, $q_1 = \alpha_2p + \beta_2q$라 하자. $\alpha_1\beta_2 \ne \alpha_2\beta_1$이므로 $p$와 $q$도 $p_1$과 $q_1$의 일차결합이다. 따라서 $p_1$과 $q_1$에는 공통인 근이 없고, 두 차수 가운데 큰 것은 $N$이다. $i = 3, 4$에서 $\alpha_ip + \beta_iq = \gamma_ip_1 + \delta_iq_1$로 쓰면, $(\alpha_i, \beta_i)$는 $(\alpha_1, \beta_1)$의 상수배도 $(\alpha_2, \beta_2)$의 상수배도 아니므로 $\gamma_i \ne 0$, $\delta_i \ne 0$이고, $\gamma_3\delta_4 \ne \gamma_4\delta_3$이다. 제곱의 상수배는 제곱이므로 $p_2 = \gamma_3p_1$과 $q_2 = -\delta_3q_1$은 제곱이고, $p_2 - q_2$도 제곱이다. 또 $\gamma_4p_1 + \delta_4q_1$에 $\gamma_3\gamma_4^{-1}$을 곱하면
$$
p_2 - \nu q_2, \qquad \nu = \frac{\gamma_3\delta_4}{\gamma_4\delta_3}
$$
이고 이것도 제곱이다. $\nu \ne 0$, $\nu \ne 1$이다. $\mu^2 = \nu$인 $\mu \in k$와 $p_2 = u^2$, $q_2 = v^2$인 $u, v \in k[T]$를 잡는다. $u$와 $v$에는 공통인 근이 없고, 두 차수 가운데 큰 것은 $N/2$이므로 $N$보다 작다.

$(u - v)(u + v) = p_2 - q_2$와 $(u - \mu v)(u + \mu v) = p_2 - \nu q_2$는 제곱이다. $u - v$와 $u + v$의 공통인 근 $r$이 있으면 $2u(r) = 0$, $2v(r) = 0$이고, 표수가 $2$가 아니므로 $u(r) = v(r) = 0$이 되어 모순이다. $\mu \ne 0$이므로 $u - \mu v$와 $u + \mu v$에도 공통인 근이 없다. 두 곱이 $0$이 아니면 $(\dagger)$에 의해 네 다항식
$$
u - v,\quad u + v,\quad u - \mu v,\quad u + \mu v
$$
는 모두 제곱이다. 곱 하나가 $0$이면 어떤 $\varepsilon \in \{1, -1, \mu, -\mu\}$에서 $u = \varepsilon v$이고, $u$와 $v$에 공통인 근이 없으므로 $v$는 근이 없어 상수이고 $u$도 상수이다. 곱이 모두 $0$이 아니면, $\nu \ne 0$, $\nu \ne 1$이고 표수가 $2$가 아니어서 $1, -1, \mu, -\mu$가 서로 다르므로 네 일차결합은 (1)의 가정을 만족하고, 귀납 가정에 의해 $u$와 $v$는 상수이다. 어느 경우에나 $p_2$와 $q_2$, 따라서 $p_1$과 $q_1$은 상수이고 $N = 0$이다. 모순이다.

**2의 증명.** $f = p/q$라 하자. $p, q \in k[T]$, $q \ne 0$이고, 공통인 일차 인수를 지워 $p$와 $q$에 공통인 근이 없게 한다. 식의 양변에 $q^4$을 곱하면
$$
(q^2g)^2 = q\,p\,(p - q)(p - \lambda q) \in k[T]
$$
이다. $k[T]$는 정수적으로 닫힌 정역이므로([[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)) $w = q^2g \in k[T]$이다. $w = 0$이면 $g = 0$이고 $f$는 $0$, $1$, $\lambda$ 가운데 하나이다. $w \ne 0$이라 하자. $q$, $p$, $p - q$, $p - \lambda q$ 가운데 어느 둘에도 공통인 근이 없다. 둘의 공통인 근은 $p$와 $q$의 공통인 근이기 때문이다($\lambda \ne 0$, $\lambda \ne 1$). $(\dagger)$에 의해 넷은 모두 제곱이고, 이들은 계수의 순서쌍이 $(0, 1)$, $(1, 0)$, $(1, -1)$, $(1, -\lambda)$인 $p$와 $q$의 일차결합이다. (1)에 의해 $p$와 $q$는 상수이고 $f \in k$이다. $w^2$이 상수이므로 $w$도 상수이고 $g \in k$이다.

**3의 증명.** $c = X(X - 1)(X - \lambda)$라 하고 $Y^2 - c = uv$라 하자. $Y$에 대한 차수의 합은 $2$이다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)). 한쪽의 차수가 $0$이면 그것은 $Y^2$의 계수 $1$을 나누므로 가역원이다. 둘 다 $1$이면 $Y$의 계수의 곱이 $1$이므로 둘은 상수이고, 상수배를 옮겨 $u = Y + u_0$, $v = Y + v_0$($u_0, v_0 \in k[X]$)으로 둘 수 있다. 그러면 $v_0 = -u_0$이고 $c = u_0^2$인데 $c$의 차수는 $3$이다. 모순이다. 따라서 이것은 기약원이고 $E$는 기약이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)).

**4의 증명.** $\varphi = (\varphi_1, \varphi_2)$라 하자. 유리사상과 쌍유리 동치의 (1)에 의해 $\varphi_2^2 = \varphi_1(\varphi_1 - 1)(\varphi_1 - \lambda)$이다. $P, Q \in \operatorname{Dom} \varphi$라 하고 $\varphi(P) = \varphi(Q)$를 보이자. $i = 1, 2$에 대하여 $\varphi_i$의 분모 아이디얼에 $P$에서 값이 $0$이 아닌 $h$와 $Q$에서 값이 $0$이 아닌 $h'$이 있다. $h$, $h'$, $h + h'$ 가운데 하나는 두 점 모두에서 값이 $0$이 아니다. $h(Q) = 0$이고 $h'(P) = 0$이면 $h + h'$이 그렇기 때문이다. 따라서 $\varphi_i = a_i/b_i$이고 $b_i(P) \ne 0$, $b_i(Q) \ne 0$인 다항식 $a_i$, $b_i$가 있다.

$a_i$와 $b_i$에 $P + T(Q - P)$의 좌표를 대입하여 얻는 $k[T]$의 원소를 $\tilde a_i$, $\tilde b_i$라 하자. $\tilde b_i(0) = b_i(P) \ne 0$이므로 $\tilde b_i \ne 0$이다. $\varphi_1$과 $\varphi_2$의 등식에서 분모를 없앤
$$
a_2^2\,b_1^3 = b_2^2\,a_1(a_1 - b_1)(a_1 - \lambda b_1)
$$
은 다항식의 등식이므로 대입한 뒤에도 성립한다. 따라서 $f = \tilde a_1/\tilde b_1$과 $g = \tilde a_2/\tilde b_2$는 (2)의 식을 만족하고, (2)에 의해 $k$의 원소이다. $\tilde a_1 = f\,\tilde b_1$에 $T = 0$과 $T = 1$을 대입하면 $\varphi_1(P) = f = \varphi_1(Q)$이고, 마찬가지로 $\varphi_2(P) = g = \varphi_2(Q)$이다. 그러므로 $\varphi_1$과 $\varphi_2$의 값은 $\operatorname{Dom} \varphi$에서 상수이고, $\varphi_1$과 $\varphi_2$는 그 상수와 같다([[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (3)).

**5의 증명.** $E$가 유리 다양체이면 어떤 $d$에서 상이 조밀한 유리사상 $\varphi : k^d \dashrightarrow E$가 있다. (4)에 의해 그 상은 한 점이고, 한 점은 닫혀 있으므로([[zariski-topology|자리스키 위상]]의 (2)) $E$는 한 점이다. 그러나 $(0, 0)$과 $(1, 0)$은 $E$의 서로 다른 점이다. 나머지는 유리사상과 쌍유리 동치의 (5)이고, $k^d$와 동형이면 좌표환이 동형이고 따라서 유리함수체도 동형이다.

**6의 증명.** $\lambda \ne 0$은 $e_3 \ne e_1$에서, $\lambda \ne 1$은 $e_3 \ne e_2$에서 나온다. $c = \alpha(X - e_1)(X - e_2)(X - e_3)$, $\alpha \ne 0$이다. $e = e_2 - e_1$이라 하고 $s^2 = \alpha e^3$인 $s \in k$를 잡으면 $s \ne 0$이다. $c(e_1 + eX) = \alpha e^3 X(X - 1)(X - \lambda)$이므로, $(x, y)$를 $(e_1 + ex,\ sy)$로 보내는 다항사상은 $E$를 $\mathbf{Z}(Y^2 - c)$로 보내고, $(x, y)$를 $(e^{-1}(x - e_1),\ s^{-1}y)$로 보내는 다항사상이 그 역이다. 동형인 대수적 집합은 위상동형이고 좌표환이 동형이므로([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4)) (3)과 (5)에서 기약이라는 것과 유리 다양체가 아니라는 것이 나온다. 유리사상 $k^d \dashrightarrow \mathbf{Z}(Y^2 - c)$의 두 좌표 $\varphi_1$, $\varphi_2$에 대하여 $(e^{-1}(\varphi_1 - e_1),\ s^{-1}\varphi_2)$는 $E$로의 유리사상이므로 (4)를 쓴다.
:::

## 예시와 반례

:::example[Y² = X³ − X]
$k = \mathbb{C}$이고 $c = X^3 - X$이면 근은 $0, 1, -1$이고 $e_1 = 0$, $e_2 = 1$, $e_3 = -1$로 두면 $\lambda = -1$입니다. (6)에 의해 $\mathbf{Z}(Y^2 - X^3 + X)$는 유리 다양체가 아닙니다. 상수가 아닌 유리함수 $f(t)$, $g(t)$로 $g(t)^2 = f(t)^3 - f(t)$가 되게 할 수 없습니다.
:::

:::example[직선에서 오는 다항사상]
(4)에 $d = 1$을 쓰면 $k^1$에서 $E$로의 다항사상은 모두 상수입니다. 뾰족점이 있는 삼차곡선 $\mathbf{Z}(Y^2 - X^3)$에는 $t$를 $(t^2, t^3)$으로 보내는 전단사인 다항사상이 있었습니다. 식의 모양은 비슷하지만 두 곡선은 크게 다릅니다.
:::

:::counterexample[두 근이 겹치는 경우]
$\lambda = 0$으로 두면 식은 $g^2 = f^2(f - 1)$입니다. $f = T^2 + 1$, $g = T(T^2 + 1)$이 상수가 아닌 해입니다. $\lambda = 1$이면 $g^2 = f(f - 1)^2$이고 $f = T^2$, $g = T(T^2 - 1)$이 해입니다. (2)에서 $\lambda \ne 0$과 $\lambda \ne 1$은 모두 필요합니다.
:::

:::counterexample[표수가 2 인 체]
$k$의 표수가 $2$이고 $\lambda \in k$가 $0$도 $1$도 아니라 합시다. $\alpha^2 = \lambda$인 $\alpha \in k$를 잡고 $c = X(X - 1)(X - \lambda)$라 하면, 표수가 $2$이므로
$$
\begin{aligned}
c(\alpha + X) &= c(\alpha) + X^3 \\
&\quad + (\alpha^2 + \alpha + 1)X^2
\end{aligned}
$$
입니다. $\beta^2 = c(\alpha)$이면 $(Y + \beta)^2 = Y^2 + c(\alpha)$이므로, 점을 $(\alpha, \beta)$만큼 옮기면 식은 $Y^2 = X^3 + (\alpha^2 + \alpha + 1)X^2$이 됩니다. 오른쪽의 차수가 홀수여서 다항식의 제곱이 아니므로 $Y^2 - X^3 - (\alpha^2 + \alpha + 1)X^2$은 기약원이고, 이 곡선은 [[rational-variety-examples|유리 다양체의 예]]의 (2)에 의해 유리 다양체입니다. 표수가 $2$가 아니라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 일차결합을 셋만 가정하면 어떻게 되는가?]
결론이 성립하지 않습니다. $k$의 표수가 $2$가 아니므로 $p = (T^2 + 1)^2$, $q = (2T)^2$은 공통인 근이 없고, $p$, $q$와 $p - q = (T^2 - 1)^2$이 모두 제곱이지만 상수가 아닙니다.
:::

:::check[E 의 점은 유한 개뿐이어서 매개화할 수 없는 것인가?]
아닙니다. $k$의 모든 원소 $x$에 대하여 $y^2 = x(x - 1)(x - \lambda)$인 $y$가 있으므로 $E$의 점은 무한히 많습니다. 다만 그 점들을 유리함수로 이어 적을 수 없습니다.
:::
