---
title: 유리 다양체의 예
title_en: Examples of Rational Varieties
aliases: [유리 다양체의 예, 유리곡선, 기약인 이차곡선의 유리성, 특이점이 있는 삼차곡선의 유리성, 크레모나 변환, rational curve, rationality of conics, nodal cubic, cuspidal cubic, Cremona transformation]
kind: proposition
field: algebraic-geometry
msc: ["14E05", "14M20"]
level: undergrad
summary: 마지막 부정원에 대하여 일차인 기약 다항식의 영점, 평면의 기약 이차곡선, 원점을 지나는 직선과 한 점에서만 더 만나는 삼차곡선은 유리 다양체이다. 좌표를 모두 역수로 바꾸는 크레모나 변환은 공간에서 자기 자신으로 가는 쌍유리 사상이지만 다항사상은 아니다.
requires: [function, injective-surjective-bijective, field, algebraically-closed-field, evaluation-homomorphism, factor-theorem-for-polynomials, divisibility-in-integral-domains, polynomial-ring-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, algebraic-set, dense-subset, zariski-topology, irreducible-topological-space, irreducible-algebraic-sets, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, function-field-of-an-affine-variety, rational-maps-of-affine-varieties]
proof: full
sources:
  - ref: kollar-rational-and-nonrational-varieties
    loc: "1절 1.3 Quadrics (p.4), 1.5 Singular cubics (p.5)"
    checked: original
    note: "출처는 특이점이 있는 기약 삼차 초곡면이 뿔이 아니면 유리 다양체임을, 특이점에서 나가는 직선이 초곡면과 한 점에서 더 만난다는 사영으로 보인다. (2)와 (3)의 (ii)는 평면에서 같은 직선들을 y/x 로 적은 것이다. 1.3 은 매끄러운 이차 초곡면을 그 위의 한 점에서 사영하여 유리 다양체임을 보인다. (3)의 (i)이 평면에서 같은 사영을 쓴다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절 Example 1.32 (p.12)"
    checked: original
    note: "출처는 사영공간의 표준 크레모나 변환을 다룬다. (5)는 이것을 마지막 사영좌표가 1 인 점에서 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 좌표환과 좌표함수는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것, 유리사상, 쌍유리 사상, 유리 다양체는 [[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 것이다. 정역의 [[divisibility-in-integral-domains|기약원]]은 그 뜻대로 쓴다. 다음이 성립한다.

1. (한 부정원에 대하여 일차인 다항식) $d \ge 0$이고 $g, h \in k[X_1, \dots, X_d]$이며 $g \ne 0$이고 $g$와 $h$를 모두 나누는 기약원이 없다고 하자. 그러면 $F = gX_{d+1} - h$는 $k[X_1, \dots, X_{d+1}]$의 기약원이고, $(p_1, \dots, p_{d+1})$을 $(p_1, \dots, p_d)$로 보내는 다항사상 $\mathbf{Z}(F) \to k^d$는 쌍유리 사상이다. 그 역은 $(X_1, \dots, X_d, h/g)$이다. 특히 $\mathbf{Z}(F)$는 유리 다양체이다.
2. (원점을 지나는 직선) $m \ge 2$이고 $f \in k[X, Y]$가 전체 차수 $m$인 기약원이며, $f$의 [[total-degree-and-homogeneous-polynomials|동차 부분]] 가운데 $m - 1$차와 $m$차가 아닌 것은 모두 $0$이라 하자. $a, b \in k[T]$를 $a = f_{(m-1)}(1, T)$, $b = f_{(m)}(1, T)$로 두면 $b \ne 0$이고, $y/x$는 $\mathbf{Z}(f)$에서 $k^1$로 가는 쌍유리 사상이며 그 역은 $(-a/b,\ -Ta/b)$이다. 특히 $\mathbf{Z}(f)$는 유리 다양체이다.
3. (이차곡선과 특이점이 있는 삼차곡선)
   - (i) $f \in k[X, Y]$가 전체 차수 $2$인 기약원이면 $\mathbf{Z}(f)$는 유리 다양체이다.
   - (ii) $\mathbf{Z}(Y^2 - X^3)$과 $\mathbf{Z}(Y^2 - X^3 - X^2)$은 기약이고 유리 다양체이다.
4. (사차원 공간의 이차 초곡면) $\mathbf{Z}(X_1X_2 - X_3X_4) \subseteq k^4$는 유리 다양체이고 $k^3$과 쌍유리 동치이다.
5. (크레모나 변환) $n \ge 1$이면 $\kappa = (1/X_1, \dots, 1/X_n)$은 $k^n$에서 $k^n$으로의 쌍유리 사상이고 $\kappa \circ \kappa = (X_1, \dots, X_n)$이다. $\operatorname{Dom} \kappa = D(X_1 \cdots X_n)$이다.
:::

:::english
Let $k$ be an algebraically closed field. Coordinate rings and coordinate functions are those of the item on the coordinate ring; rational maps, birational maps and rational varieties are those of the item on rational maps. Irreducible elements of an integral domain have their usual meaning. The following hold.

1. (Polynomials of degree one in one indeterminate) Let $d \ge 0$ and $g, h \in k[X_1, \dots, X_d]$, where $g \ne 0$ and no irreducible element divides both $g$ and $h$. Then $F = gX_{d+1} - h$ is an irreducible element of $k[X_1, \dots, X_{d+1}]$, and the polynomial map $\mathbf{Z}(F) \to k^d$ sending $(p_1, \dots, p_{d+1})$ to $(p_1, \dots, p_d)$ is a birational map. Its inverse is $(X_1, \dots, X_d, h/g)$. In particular $\mathbf{Z}(F)$ is a rational variety.
2. (Lines through the origin) Let $m \ge 2$ and let $f \in k[X, Y]$ be an irreducible element of total degree $m$ all of whose homogeneous components other than those of degrees $m - 1$ and $m$ are $0$. Put $a = f_{(m-1)}(1, T)$ and $b = f_{(m)}(1, T)$, elements of $k[T]$. Then $b \ne 0$, and $y/x$ is a birational map from $\mathbf{Z}(f)$ to $k^1$ whose inverse is $(-a/b,\ -Ta/b)$. In particular $\mathbf{Z}(f)$ is a rational variety.
3. (Conics and singular cubics)
   - (i) If $f \in k[X, Y]$ is an irreducible element of total degree $2$, then $\mathbf{Z}(f)$ is a rational variety.
   - (ii) $\mathbf{Z}(Y^2 - X^3)$ and $\mathbf{Z}(Y^2 - X^3 - X^2)$ are irreducible and are rational varieties.
4. (A quadric hypersurface in four-space) $\mathbf{Z}(X_1X_2 - X_3X_4) \subseteq k^4$ is a rational variety and is birationally equivalent to $k^3$.
5. (The Cremona transformation) If $n \ge 1$, then $\kappa = (1/X_1, \dots, 1/X_n)$ is a birational map from $k^n$ to $k^n$, and $\kappa \circ \kappa = (X_1, \dots, X_n)$. We have $\operatorname{Dom} \kappa = D(X_1 \cdots X_n)$.
:::

## 직관

등대가 한 점에 서서 빛을 한 바퀴 돌린다고 합시다. 빛줄기마다 곡선의 점이 꼭 하나씩 걸린다면, 빛줄기의 방향만으로 곡선의 점을 부를 수 있습니다. 방향은 수 하나로 적히므로 곡선은 직선과 거의 같아집니다. (2)의 $y/x$가 바로 원점에 선 등대의 빛줄기 방향입니다.

이차곡선에서는 등대를 곡선 위의 아무 점에나 세우면 됩니다. 그 점을 지나는 직선은 몇 개를 빼면 곡선과 꼭 한 번 더 만나기 때문입니다. 삼차곡선에서는 직선이 대체로 세 번 만나므로 보통의 점에 세우면 빛줄기에 점이 둘씩 걸립니다. 뾰족점이나 스스로 만나는 점에 세우면 그 점이 이미 두 번을 차지하므로 하나만 남습니다.

(1)은 더 단순합니다. $gX_{d+1} = h$는 $X_{d+1}$을 $h/g$로 풀라는 식이므로, 이 집합은 유리함수의 그래프와 거의 같습니다.

## 증명

:::idea
쌍유리 사상임을 보이는 방법은 하나이다. 상이 조밀한 유리사상 $\psi$를 적고 $\psi^*$가 전사임을 확인한다. 곧 유리함수체의 생성원인 좌표함수를 $\psi$의 좌표들의 유리식으로 쓰면 된다.
:::

:::hint
(2) $t = y/x$라 두면 $y = tx$입니다. 이것을 $f(x, y) = 0$에 넣고 $x$의 거듭제곱으로 나누면 $x$에 대한 몇 차 식이 남나요?
:::

:::proof
**1의 증명.** $F = uv$라 하자. $F$의 $X_{d+1}$에 대한 차수는 $1$이므로 $u$와 $v$ 가운데 하나, 이를테면 $v$에는 $X_{d+1}$이 나타나지 않는다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)). $X_{d+1}$의 계수와 나머지를 견주면 $v$는 $g$와 $h$를 모두 나누므로, $v$를 나누는 기약원은 없고 $v$는 가역원이다. 따라서 $F$는 기약원이다. $V = \mathbf{Z}(F)$는 기약이고 $\operatorname{Van}(V)$는 $F$의 배수 전체이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)).

$\pi : V \to k^d$를 진술의 다항사상이라 하자. $q \in k[X_1, \dots, X_d]$가 $0$이 아니면 $X_{d+1}$에 대한 차수가 $0$이므로 $F$의 배수가 아니고, 따라서 $\pi^*(q) = q(x_1, \dots, x_d) \ne 0$이다. $\pi^*$는 단사이므로 $\pi$의 상은 조밀하다([[rational-maps-of-affine-varieties|유리사상과 쌍유리 동치]]의 (2)). $k(V)$에서 $g(x_1, \dots, x_d) \ne 0$이고
$$
x_{d+1} = \frac{h(x_1, \dots, x_d)}{g(x_1, \dots, x_d)}
$$
이므로 $\pi^* : k(X_1, \dots, X_d) \to k(V)$의 상은 $x_1, \dots, x_{d+1}$을 모두 품는다. 상은 부분체이므로 $\pi^*$는 전사이고 $\pi$는 쌍유리 사상이다(유리사상과 쌍유리 동치의 (4)). $(\pi^*)^{-1}$이 좌표함수를 보내는 곳을 읽으면 역은 $(X_1, \dots, X_d, h/g)$이다.

**2의 증명.** $V = \mathbf{Z}(f)$는 기약이고 $\operatorname{Van}(V)$는 $f$의 배수 전체이다. $0$이 아닌 $f$의 배수의 전체 차수는 $m \ge 2$ 이상이므로(전체 차수와 동차다항식의 (3)의 (iii)), $k[V]$에서 $x \ne 0$이고 모든 $c \in k$에서 $y - cx \ne 0$이다. $t = y/x \in k(V)$라 하면 $t \notin k$이다. $0 \ne q \in k[T]$는 $k$ 위에서 일차식들의 곱의 상수배이므로 $q(t) \ne 0$이다. $(\dagger)$

$f_{(m)} = \sum_{i=0}^{m} c_i X^{m-i}Y^i$이면 $b = \sum_{i=0}^{m} c_i T^i$이고, $f_{(m)} \ne 0$이므로 $b \ne 0$이다. $k(V)$에서 $y = tx$이고 $f(x, y) = 0$이므로
$$
x^{m-1}\bigl(a(t) + x\,b(t)\bigr) = 0
$$
이다. $x \ne 0$이고 $(\dagger)$에 의해 $b(t) \ne 0$이므로 $x = -a(t)/b(t)$이고 $y = -t\,a(t)/b(t)$이다. $\psi = y/x : V \dashrightarrow k^1$은 유리사상이고, $\psi^*$는 $q \in k[T]$를 $q(t)$로 보내므로 $(\dagger)$에 의해 단사이다. 넓힌 $\psi^* : k(T) \to k(V)$의 상은 $x$와 $y$를 품는 부분체이므로 $k(V)$이다. 유리사상과 쌍유리 동치의 (2)와 (4)에 의해 $\psi$는 쌍유리 사상이고, 그 역의 좌표는 $(\psi^*)^{-1}(x) = -a/b$와 $(\psi^*)^{-1}(y) = -Ta/b$이다.

**3의 증명.** (i) $f$는 상수가 아니므로 $f(u, v) = 0$인 $(u, v) \in k^2$이 있다($\mathbf{Z}(f)$는 기약이므로 공집합이 아니다). $f'(X, Y) = f(X + u, Y + v)$라 하자. $X$를 $X + u$로, $Y$를 $Y + v$로 보내는 $k$-대수 준동형 $k[X, Y] \to k[X, Y]$는 동형사상이고 전체 차수를 늘리지 않으며 그 역도 그렇다. 따라서 $f'$은 전체 차수 $2$인 기약원이고 상수항은 $f(u, v) = 0$이다. (2)를 $m = 2$로 쓰면 $\mathbf{Z}(f')$은 유리 다양체이다. $(p_1, p_2)$를 $(p_1 + u, p_2 + v)$로 보내는 다항사상은 $\mathbf{Z}(f')$에서 $\mathbf{Z}(f)$로의 동형사상이므로 두 좌표환은 $k$-대수로 동형이고([[polynomial-map-between-algebraic-sets|다항사상과 좌표환의 당김]]의 (4)), 분수체도 $k$ 위에서 동형이다. 그러므로 $\mathbf{Z}(f)$도 유리 다양체이다.

(ii) $c = X^3$이거나 $c = X^3 + X^2$이라 하고 $Y^2 - c = uv$라 하자. $Y$에 대한 차수의 합은 $2$이다. 한 쪽의 차수가 $0$이면 그것은 $Y^2$의 계수 $1$을 나누므로 가역원이다. 둘 다 $1$이면 $Y$의 계수의 곱이 $1$이므로 둘은 상수이고, 상수배를 옮겨 $u = Y + u_0$, $v = Y + v_0$($u_0, v_0 \in k[X]$)으로 둘 수 있다. 그러면 $v_0 = -u_0$이고 $c = u_0^2$인데, $c$의 차수 $3$은 짝수가 아니다. 따라서 $Y^2 - c$는 기약원이다. 두 다항식의 $0$이 아닌 동차 부분은 $2$차와 $3$차이므로 (2)를 $m = 3$으로 쓴다.

**4의 증명.** 부정원의 이름을 바꾸어 $X_1$을 마지막 부정원으로 보면 $X_1X_2 - X_3X_4$는 $g = X_2$, $h = X_3X_4$로 둔 (1)의 꼴이다. $g$와 $h$를 모두 나누는 기약원은 없다. 좌표의 순서를 바꾸는 것은 동형사상이다.

**5의 증명.** $1 \le i \le n$이라 하자. $X_i \cdot (1/X_i) = 1$이므로 $X_i \ne 0$인 점은 $1/X_i$의 정의역에 속한다. 거꾸로 $1/X_i = a/b$이면 $b = aX_i$이므로 $i$번째 좌표가 $0$인 점에서 $b$의 값은 $0$이고, 그 점은 정의역에 속하지 않는다([[function-field-of-an-affine-variety|기약인 대수적 집합의 유리함수체]]의 (2)). 따라서 $\operatorname{Dom} \kappa = D(X_1 \cdots X_n)$이다. $\kappa$는 이 열린집합에서 자기 자신으로의 함수이고 두 번 거듭하면 항등함수이므로, 그 상은 $D(X_1 \cdots X_n)$이고 조밀하다. 유리사상과 쌍유리 동치의 (3)에 의해 $\kappa \circ \kappa$와 $(X_1, \dots, X_n)$은 이 열린집합에서 값이 같으므로 같다(기약인 대수적 집합의 유리함수체의 (3)). 그러므로 $\kappa$는 쌍유리 사상이다.
:::

## 예시와 반례

:::example[원의 매개화]
$k = \mathbb{C}$이고 $f = X^2 + Y^2 - 1$이라 합시다. 점 $(-1, 0)$을 원점으로 옮기면 $f' = f(X - 1, Y) = X^2 + Y^2 - 2X$이고 $a = -2$, $b = 1 + T^2$입니다. (2)의 역은 $\bigl(\frac{2}{1 + T^2}, \frac{2T}{1 + T^2}\bigr)$입니다. 다시 $(-1, 0)$만큼 옮기면 원의 점은 $\bigl(\frac{1 - T^2}{1 + T^2}, \frac{2T}{1 + T^2}\bigr)$로 적힙니다. $T = \frac{1}{2}$을 넣으면 $\bigl(\frac{3}{5}, \frac{4}{5}\bigr)$입니다.
:::

:::example[스스로 만나는 점이 있는 삼차곡선]
$f = Y^2 - X^3 - X^2$이면 $a = T^2 - 1$이고 $b = -1$이므로 (2)의 역은 $(T^2 - 1,\ T^3 - T)$입니다. 분모가 상수이므로 이것은 $k^1$에서 정의된 다항사상입니다. $k$의 표수가 $2$가 아니면 $T = 1$과 $T = -1$이 모두 원점으로 갑니다.
:::

:::counterexample[쌍유리 사상이지만 어떤 직선을 한 점으로 보내는 사상]
$k^2$에서 $\mu = (X, XY)$는 $k^2$에서 $k^2$으로의 다항사상이고, $(X, Y/X)$를 역으로 갖는 쌍유리 사상입니다. $\mu$는 $X = 0$인 직선의 모든 점을 원점으로 보냅니다. 쌍유리 사상은 정의역의 모든 점에서 단사일 필요가 없습니다.
:::

:::counterexample[기약이 아닌 이차식]
$f = XY$는 전체 차수가 $2$이지만 기약원이 아닙니다. $\mathbf{Z}(XY)$는 두 직선의 합집합이고 기약이 아니므로 유리함수체를 정하지 않았고, (3)의 (i)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[𝐙(XY − 1) 이 유리 다양체인 것을 (1)로 볼 수 있는가?]
그렇습니다. $d = 1$, $g = X$, $h = 1$로 두면 $F = XY - 1$입니다. 역은 $(X, 1/X)$입니다.
:::

:::check[(2)를 Y² = X³ 에 쓰면 역은 무엇인가?]
$f = Y^2 - X^3$이면 $a = T^2$, $b = -1$이므로 역은 $(T^2, T^3)$입니다.
:::
