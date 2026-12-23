---
title: 위상 켤레
title_en: Topological Conjugacy
aliases: [위상 켤레, 켤레, 위상 켤레인 함수, topological conjugacy, topologically conjugate, topological equivalence, semiconjugacy, factor map]
kind: definition
field: dynamical-systems
msc: ["37C15", "37B02"]
level: undergrad
summary: 두 연속함수 f 와 g 가 위상동형사상 h 로 좌표를 바꾸면 같은 함수가 될 때, 곧 h ∘ f = g ∘ h 일 때 위상 켤레라고 한다. 이 관계가 동치관계의 성질을 갖는다는 것과, 가장 작은 주기, 궤도의 조밀, 주기점의 조밀, 반복의 수렴이 켤레인 함수 사이에서 그대로 옮겨진다는 것을 증명한다.
requires: [set, function, function-composition, composition-is-associative, inverse-function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, mathematical-induction, divisibility, power-of-a-real-number, real-order-axioms, order-properties-of-reals, topological-space, neighborhood, continuous-map, homeomorphism, composition-of-continuous-maps, continuity-criteria, dense-subset, closure-by-neighborhoods, sequence-in-a-space, iterates-of-a-map, periodic-point-of-a-map, inverse-of-strictly-monotone-function]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.3절 On the definition of chaos, (11.10) 과 그 앞뒤 (p.296), Problem 11.5 (p.298)"
    checked: original
    note: "출처는 거리공간 위의 두 이산 동역학계가 위상동형사상으로 (11.10)의 그림을 가환하게 만들 때 'topological equivalent' 라 하고, 주기 n 인 점이 서로 옮겨지며 위상적인 성질이 한쪽에서 성립하는 것과 다른 쪽에서 성립하는 것이 같다고 적는다. 이 항목은 위상공간에서 정의하고 옮겨지는 성질을 하나씩 증명한다. Problem 11.5 는 이차함수를 x² + c 로 옮기는 일차식의 켤레를 구하는 문제이고, 확인 질문 '이차함수의 모양 바꾸기'의 함수는 그 특별한 경우이다."
  - ref: planetmath-dynamical-systems
    loc: "topological conjugation, 37C15-TopologicalConjugation.tex:53–58, 66–73"
    checked: original
    note: "출처는 위상공간 위의 연속함수 f, g 에 대하여 fh = hg 인 연속 전사 h : Y → X 가 있으면 'topologically semiconjugate', h 가 위상동형사상이면 'topologically conjugate' 라 한다. (4)의 가정이 앞의 것이며, h 의 방향은 이 항목과 반대로 적혀 있다. 연속인 전사 전체에서 동치관계라는 것과 gⁿ = h⁻¹fⁿh 라는 것도 적는다."
  - ref: ruette-chaos-on-the-interval
    loc: "1.2.4소절 Semi-conjugacy, conjugacy (p.4); 1.3.3소절 Rescaling (p.5)"
    checked: original
    note: "출처는 콤팩트 거리공간에서 ϕ ∘ f = g ∘ ϕ 인 연속 전사 ϕ 를 'semi-conjugacy' 라 하고, 위상동형사상이면 'conjugate' 라 하며 동치관계라고 적는다. 미분에 관한 성질은 지켜지지 않을 수 있다고 덧붙인다. 1.3.3소절은 일차함수로 하는 켤레를 'rescaling' 이라 부르고, 감소하는 일차함수이면 그래프가 반 바퀴 돌아간다고 적는다. 확인 질문 '이차함수의 모양 바꾸기'의 켤레도 일차함수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
위상공간과 [[continuous-map|연속]]인 함수, [[homeomorphism|위상동형사상]]은 앞에서 정한 그대로이다. 반복 $f^n$, 궤도, "$f^n(x)$가 $p$로 수렴한다"는 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, "주기 $n$인 점"은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. 아래에서 $X$, $Y$, $Z$는 위상공간이고 $f : X \to X$, $g : Y \to Y$, $k : Z \to Z$는 연속함수이다.

**위상 켤레.** 위상동형사상 $h : X \to Y$가
$$
h \circ f = g \circ h
$$
를 만족하면, 곧 모든 $x \in X$에서 $h(f(x)) = g(h(x))$이면 "$h$는 $f$를 $g$로 옮기는 **위상 켤레**(topological conjugacy)이다"라 한다. 그런 $h$가 있을 때 $f$와 $g$는 **위상 켤레이다**(topologically conjugate)라 한다.

다음이 성립한다. 아래에서 $n$은 자연수이다.

1. (반복) $h : X \to Y$가 $h \circ f = g \circ h$인 함수이면(연속도 전단사도 아니어도 된다), $0$ 이상인 모든 정수 $m$에서 $h \circ f^m = g^m \circ h$이다. 따라서 $x \in X$의 $f$에 의한 궤도 $O$에 대하여 $h(O)$는 $h(x)$의 $g$에 의한 궤도이다.
2. (동치관계의 성질)
   - (i) 항등함수 $i_X$는 $f$를 $f$로 옮기는 위상 켤레이다.
   - (ii) $h$가 $f$를 $g$로 옮기는 위상 켤레이면 $h^{-1}$은 $g$를 $f$로 옮기는 위상 켤레이다.
   - (iii) $h_1$이 $f$를 $g$로, $h_2$가 $g$를 $k$로 옮기는 위상 켤레이면 $h_2 \circ h_1$은 $f$를 $k$로 옮기는 위상 켤레이다.
3. (옮겨지는 성질) $h$가 $f$를 $g$로 옮기는 위상 켤레이고 $x, p \in X$이면 다음이 성립한다.
   - (i) $x$가 $f$의 주기 $n$인 점인 것은 정확히 $h(x)$가 $g$의 주기 $n$인 점일 때이다. 따라서 $h$는 $f$의 주기 $n$인 점 전체에서 $g$의 주기 $n$인 점 전체로의 전단사를 준다.
   - (ii) $x$의 $f$에 의한 궤도가 $X$에서 조밀한 것은 정확히 $h(x)$의 $g$에 의한 궤도가 $Y$에서 조밀할 때이다.
   - (iii) $f$의 주기점 전체가 $X$에서 조밀한 것은 정확히 $g$의 주기점 전체가 $Y$에서 조밀할 때이다.
   - (iv) $f^m(x)$가 $p$로 수렴하는 것은 정확히 $g^m(h(x))$가 $h(p)$로 수렴할 때이다.
4. (연속인 전사이기만 할 때) $h : X \to Y$가 $h \circ f = g \circ h$인 연속인 전사이고 $x \in X$이면 다음이 성립한다.
   - (i) $x$가 $f$의 주기 $n$인 점이면 $h(x)$는 $g$의 주기점이고 그 가장 작은 주기는 $n$의 약수이다.
   - (ii) $x$의 $f$에 의한 궤도가 $X$에서 조밀하면 $h(x)$의 $g$에 의한 궤도는 $Y$에서 조밀하다.
   - (iii) $f$의 주기점 전체가 $X$에서 조밀하면 $g$의 주기점 전체는 $Y$에서 조밀하다.
:::

:::english
Topological spaces, continuous functions and homeomorphisms are as defined earlier. The iterates $f^n$, orbits, and the phrase "$f^n(x)$ converges to $p$" are as in the entry on iterates and orbits of a map, and "point of period $n$" is as in the entry on periodic points and least periods. Throughout, $X$, $Y$, $Z$ are topological spaces and $f : X \to X$, $g : Y \to Y$, $k : Z \to Z$ are continuous functions.

**Topological conjugacy.** If a homeomorphism $h : X \to Y$ satisfies
$$
h \circ f = g \circ h,
$$
that is, $h(f(x)) = g(h(x))$ for all $x \in X$, we say that $h$ is a **topological conjugacy** carrying $f$ to $g$. When such an $h$ exists, $f$ and $g$ are called **topologically conjugate**.

The following hold. Here $n$ is a natural number.

1. (Iterates) If $h : X \to Y$ is a function with $h \circ f = g \circ h$ (it need be neither continuous nor bijective), then $h \circ f^m = g^m \circ h$ for all integers $m \ge 0$. Hence if $O$ is the orbit of $x \in X$ under $f$, then $h(O)$ is the orbit of $h(x)$ under $g$.
2. (Properties of an equivalence relation)
   - (i) The identity $i_X$ is a topological conjugacy carrying $f$ to $f$.
   - (ii) If $h$ is a topological conjugacy carrying $f$ to $g$, then $h^{-1}$ is a topological conjugacy carrying $g$ to $f$.
   - (iii) If $h_1$ carries $f$ to $g$ and $h_2$ carries $g$ to $k$, both topological conjugacies, then $h_2 \circ h_1$ is a topological conjugacy carrying $f$ to $k$.
3. (Properties that are carried over) Let $h$ be a topological conjugacy carrying $f$ to $g$, and let $x, p \in X$.
   - (i) $x$ is a point of period $n$ of $f$ exactly when $h(x)$ is a point of period $n$ of $g$. Hence $h$ gives a bijection from the points of period $n$ of $f$ onto the points of period $n$ of $g$.
   - (ii) The orbit of $x$ under $f$ is dense in $X$ exactly when the orbit of $h(x)$ under $g$ is dense in $Y$.
   - (iii) The set of periodic points of $f$ is dense in $X$ exactly when the set of periodic points of $g$ is dense in $Y$.
   - (iv) $f^m(x)$ converges to $p$ exactly when $g^m(h(x))$ converges to $h(p)$.
4. (When $h$ is only a continuous surjection) Let $h : X \to Y$ be a continuous surjection with $h \circ f = g \circ h$, and let $x \in X$.
   - (i) If $x$ is a point of period $n$ of $f$, then $h(x)$ is a periodic point of $g$ whose least period divides $n$.
   - (ii) If the orbit of $x$ under $f$ is dense in $X$, then the orbit of $h(x)$ under $g$ is dense in $Y$.
   - (iii) If the set of periodic points of $f$ is dense in $X$, then the set of periodic points of $g$ is dense in $Y$.
:::

## 직관

같은 움직임을 다른 눈금의 자로 적으면 식이 달라집니다. $h$는 $X$의 점에 $Y$의 이름표를 붙이는 방법이고, $h \circ f = g \circ h$는 "먼저 움직이고 이름표를 읽은 것"과 "먼저 이름표를 읽고 이름표끼리 움직인 것"이 같다는 말입니다. $h$가 전단사이면 $g = h \circ f \circ h^{-1}$이므로, $g$는 이름표를 떼고, 움직이고, 다시 이름표를 붙이는 함수입니다.

이름표를 바꾸어도 몇 걸음 만에 돌아오는지는 그대로입니다. $h$와 $h^{-1}$이 연속이라는 조건까지 있으면 가까워진다는 말과 빽빽하다는 말도 그대로 옮겨집니다. 그래서 다루기 어려운 함수가 다루기 쉬운 함수와 켤레라는 것을 보이면, 쉬운 쪽에서 증명한 것을 곧바로 어려운 쪽으로 가져올 수 있습니다.

옮겨지지 않는 것도 있습니다. $h$는 거리를 늘이고 줄일 수 있으므로 거리의 크기로 하는 말은 그대로 옮겨진다는 보장이 없고, $h$가 미분가능하지 않을 수 있으므로 미분계수도 마찬가지입니다. 아래의 예에서 켤레인 두 함수의 고정점에서의 미분계수가 $2$와 $8$로 다릅니다.

(4)는 이름표가 겹쳐도 되는 경우입니다. 여러 점에 같은 이름표를 붙이면 $X$의 움직임을 뭉뚱그려 본 것이 $Y$의 움직임이 됩니다. 뭉뚱그린 쪽에서는 더 빨리 돌아온 것처럼 보일 수 있어서 주기는 약수로 줄어들 수 있습니다.

## 성질의 증명

:::proof
**1의 증명.** $m = 0$이면 양쪽이 $h$이다. $m$에서 성립하면 $h \circ f^{m+1} = h \circ f \circ f^m = g \circ h \circ f^m = g \circ g^m \circ h = g^{m+1} \circ h$이다. 궤도 $O = \{f^m(x) : m \ge 0\}$의 상은 $\{h(f^m(x)) : m \ge 0\} = \{g^m(h(x)) : m \ge 0\}$이다.

**2의 증명.** (i) [[homeomorphism|위상동형사상]]의 (3)의 (i)에 의해 $i_X$는 위상동형사상이고 $i_X \circ f = f \circ i_X$이다. (ii) 같은 (3)의 (ii)에 의해 $h^{-1}$은 위상동형사상이고, $h \circ f = g \circ h$의 왼쪽과 오른쪽에 $h^{-1}$을 합성하면 $f \circ h^{-1} = h^{-1} \circ g$이다. (iii) 같은 (3)의 (iii)에 의해 합성은 위상동형사상이고 $h_2 \circ h_1 \circ f = h_2 \circ g \circ h_1 = k \circ h_2 \circ h_1$이다.

**4의 증명.** (i) (1)에 의해 $g^n(h(x)) = h(f^n(x)) = h(x)$이므로 $h(x)$는 주기점이고, [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (1)에 의해 가장 작은 주기는 $n$을 나눈다.

(ii), (iii)을 위해 $A$가 $X$에서 조밀하면 $h(A)$가 $Y$에서 조밀함을 보인다. $V$가 $Y$의 공집합이 아닌 열린집합이면 $h$가 연속인 전사이므로 $h^{-1}(V)$는 공집합이 아닌 열린집합이다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 $a \in A \cap h^{-1}(V)$가 있고 $h(a) \in h(A) \cap V$이므로, 다시 같은 (4)에 의해 $h(A)$는 조밀하다. $A$를 $x$의 궤도로 잡으면 (1)에 의해 (ii)를 얻는다. $A$를 $f$의 주기점 전체로 잡으면 (i)에 의해 $h(A)$의 원소는 모두 $g$의 주기점이다. 조밀한 집합을 포함하는 집합은 공집합이 아닌 모든 열린집합과 만나므로 조밀하고, (iii)을 얻는다.

**3의 증명.** (i) $h$가 단사이므로 자연수 $m$에 대하여 $f^m(x) = x$인 것은 정확히 $h(f^m(x)) = h(x)$일 때이고, (1)에 의해 정확히 $g^m(h(x)) = h(x)$일 때이다. 두 조건을 만족하는 $m$의 집합이 같으므로 최소 원소도 같다. $h$는 전단사이고 모든 $y \in Y$는 $h(h^{-1}(y))$이므로 둘째 문장이 나온다. (ii), (iii) $h$와 $h^{-1}$은 모두 연속인 전사이고, (2)의 (ii)에 의해 $h^{-1} \circ g = f \circ h^{-1}$이므로, (4)의 (ii), (iii)을 두 방향으로 쓴다. (iv) $f^m(x)$가 $p$로 수렴하고 $V$가 $h(p)$의 근방이면 $h^{-1}(V)$는 $p$의 근방이므로, 어떤 자연수 $M$ 이상인 모든 $m$에서 $f^m(x) \in h^{-1}(V)$, 곧 $g^m(h(x)) = h(f^m(x)) \in V$이다. 거꾸로의 방향은 $h^{-1}$에 같은 논법을 쓴다.
:::

## 예시와 반례

:::example[두 배 하기와 여덟 배 하기]
$\mathbb{R}$에서 $f(x) = 2x$, $g(x) = 8x$라 하고 $h(x) = x^3$이라 합시다. $h$는 순증가인 연속함수이고 모든 실수를 값으로 가지며, 그 역함수인 세제곱근도 [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (3)에 의해 연속이므로 위상동형사상입니다. $h(f(x)) = 8x^3 = g(h(x))$이므로 두 함수는 위상 켤레입니다. 고정점 $0$에서의 미분계수는 $2$와 $8$로 다릅니다.
:::

:::example[뒤집어 보는 두 배 하기]
$X = Y = \{x \in \mathbb{R} : x > 0\}$에서 $f(x) = 2x$, $g(x) = \frac{x}{2}$, $h(x) = \frac1x$이면 $h(f(x)) = \frac{1}{2x} = g(h(x))$입니다. $h$는 자신의 역함수이고 연속이므로 $f$와 $g$는 위상 켤레입니다. $f$는 두 점 사이의 거리를 두 배로 벌리고 $g$는 절반으로 줄입니다. 거리의 크기로 하는 말이 옮겨지지 않을 수 있다는 것을 보여 줍니다.
:::

:::counterexample[위상 켤레가 아닌 두 배 하기와 절반으로 줄이기]
$\mathbb{R}$ 전체에서는 $f(x) = 2x$와 $g(x) = \frac{x}{2}$가 위상 켤레가 아닙니다. 모든 $y$에서 $g^m(y) = 2^{-m}y$는 $0$으로 수렴합니다. $h$가 $f$를 $g$로 옮기는 위상 켤레라면 (3)의 (iv)에 의해 모든 $x$에서 $f^m(x)$가 $h^{-1}(0)$으로 수렴해야 합니다. 그런데 $x = 1$이면 $f^m(1) = 2^m$은 수렴하지 않습니다.
:::

:::counterexample[거꾸로는 옮겨지지 않는 성질]
$Y = \{q\}$가 한 점이면 어떤 $f : X \to X$에 대해서도(단 $X \ne \emptyset$) 상수함수 $h : X \to Y$가 $h \circ f = g \circ h$인 연속인 전사입니다. $Y$에서는 $q$가 고정점이고 그 궤도가 조밀합니다. 하지만 $\mathbb{R}$에서 $f(x) = x + 1$이면 주기점이 하나도 없고, 궤도 $\{x + m : m \ge 0\}$은 조밀하지 않습니다. (4)는 $f$에서 $g$로 가는 한 방향만 말합니다.
:::

## 확인 질문

:::check[이차함수의 모양 바꾸기]
$\mu \ne 0$인 실수에 대하여 $f(x) = \mu x(1 - x)$, $h(x) = -\mu x + \frac{\mu}{2}$라 합시다. $h$가 $\mathbb{R}$ 위의 $f$를 $g(y) = y^2 + c$로 옮기는 위상 켤레가 되게 하는 $c$는 무엇일까요?

---

$y = h(x)$이면 $y^2 = \mu^2 x^2 - \mu^2 x + \frac{\mu^2}{4}$이고 $h(f(x)) = -\mu^2 x(1 - x) + \frac{\mu}{2} = y^2 - \frac{\mu^2}{4} + \frac{\mu}{2}$입니다. 따라서 $c = \frac{\mu}{2} - \frac{\mu^2}{4}$입니다. $\mu \ne 0$이므로 일차함수 $h$는 위상동형사상입니다. $\mu = 4$이면 $c = -2$입니다.
:::

:::check[고정점의 개수로 가리기]
$\mathbb{R}$에서 $f(x) = x^3$과 $g(x) = x^2$이 위상 켤레가 아님을 고정점만으로 설명해 보세요.

---

$x^3 = x$의 해는 $-1, 0, 1$ 셋이고 $x^2 = x$의 해는 $0, 1$ 둘입니다. 위상 켤레 $h$가 있다면 (3)의 (i)에서 $n = 1$로 두어 고정점 전체 사이에 전단사가 있어야 하는데, 원소가 셋인 집합과 둘인 집합 사이에는 전단사가 없습니다.
:::
