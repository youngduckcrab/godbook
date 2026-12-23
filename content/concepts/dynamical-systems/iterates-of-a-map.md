---
title: 함수의 반복과 궤도
title_en: Iterates and Orbits of a Map
aliases: [함수의 반복, 반복, 궤도, 불변집합, 구간 사상, iterate, iteration, orbit, forward orbit, invariant set, interval map]
kind: definition
field: dynamical-systems
msc: ["37B02", "37E05"]
level: undergrad
summary: 집합 X 에서 자기 자신으로 가는 함수 f 를 n번 이어 붙인 fⁿ 과, 한 점에서 출발해 차례로 지나는 점들의 집합인 궤도, f 가 밖으로 내보내지 않는 f-불변인 집합, 구간에서 자기 자신으로 가는 연속함수인 구간 사상을 정한다. 반복의 지수법칙과 연속, 반복이 수렴하면 그 극한이 고정점이라는 것을 증명한다.
requires: [set, subset, set-operations, function, square-root-exists, function-composition, composition-is-associative, inverse-function, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, mathematical-induction, recursion-theorem, even-and-odd, well-ordering-principle, topological-space, continuous-map, composition-of-continuous-maps, sequence-in-a-space, hausdorff-space, continuity-preserves-convergence, limit-unique-in-hausdorff, metric-space, contraction-mapping, banach-fixed-point-theorem, interval, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, geometric-sequence-limit, limit-of-sequence, limit-of-sum-and-product, continuous-function, composition-of-continuous-functions, continuity-of-sum-and-product, continuity-agrees-with-analysis, metric-space-is-hausdorff, convergence-in-metric-spaces, group, group-action, orbit-of-an-action, symmetric-group, power-in-a-group, laws-of-exponents, orbits-of-a-permutation, number-groups, vector-space, linear-maps-form-a-vector-space, power-of-linear-map]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "10.2절 Fixed and periodic points, (10.10), (10.11), (10.13), (10.14) (p.282); 10.1절 The logistic equation, Problem 10.1 (p.281); 1.6절, (1.84) 의 설명 (p.31)"
    checked: original
    note: "출처는 거리공간 M 과 연속인 f : M → M 을 놓고 fⁿ(x) = fⁿ⁻¹(f(x)), f⁰(x) = x 로 반복을 정한다. 이 항목은 아무 집합 위에서 fⁿ⁺¹ = f ∘ fⁿ 으로 정하고, 두 꼴이 같다는 것을 (1)에 넣었다. 출처의 'forward orbit' {fⁿ(x) : n ≥ 0} 이 이 항목의 궤도이고, 출처의 'orbit' 은 뒤로 거슬러 간 점들까지 정한 다른 것이다. 출처의 'invariant' 는 f(U) ⊆ U 이며 이 항목의 f-불변과 같다. 앞으로 가는 궤도가 불변이라는 것은 출처도 (10.13) 바로 뒤에 적는다. (5)는 출처 Problem 10.1(반복이 수렴하면 그 극한은 늘 고정점인가?)이 묻는 것이고, 연속함수의 극한으로 고정점을 얻는 셈은 출처 p.31 에도 있다."
  - ref: ruette-chaos-on-the-interval
    loc: "1.2.1소절 Topological dynamical systems, invariant set 과 1.2.2소절 Trajectory, orbit, periodic point (p.2); 1.3.2소절 Interval maps, monotonicity, critical points, piecewise monotone and piecewise linear maps (p.4)"
    checked: original
    note: "출처의 'interval map' 은 닫힌구간(퇴화하지 않은 콤팩트 구간)에서 자기 자신으로 가는 연속함수이다. 이 항목의 구간 사상은 콤팩트가 아닌 구간도 허락한다. 출처의 'orbit' 은 이 항목의 궤도와 같은 집합이고, 차례까지 기억하는 것은 'trajectory' 라 부른다. 출처의 'invariant set' 은 공집합이 아닌 닫힌집합이라는 조건을 더 둔다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
함수와 [[function-composition|합성]] $g \circ f$는 앞에서 정한 그대로이고, $i_X$는 $X$ 위의 [[inverse-function|항등함수]]이며, $f|_A$는 [[adding-or-removing-an-element|함수의 제한]]이다. 아래에서 $X$는 집합이고 $f : X \to X$는 함수이다.

**반복.** $X$에서 $X$로의 함수 전체의 집합을 $\mathcal{F}$라 하자. 자연수 $m$과 $h \in \mathcal{F}$에 $f \circ h \in \mathcal{F}$를 대응시키는 함수에 [[recursion-theorem|재귀 정리]]를 쓰면, $u(1) = i_X$이고 모든 자연수 $m$에서 $u(m + 1) = f \circ u(m)$인 함수 $u : \mathbb{N} \to \mathcal{F}$가 정확히 하나 있다. $0$ 이상인 정수 $n$에 대하여 $f^n = u(n + 1)$로 정하고 $f$의 **$n$번 반복**(the $n$th iterate of $f$)이라 한다. 곧 $0$ 이상인 모든 정수 $n$에서
$$
f^0 = i_X, \qquad f^{n+1} = f \circ f^n
$$
이고, 특히 $f^1 = f$, $f^2 = f \circ f$이다. $f^n(x)$는 $x$에 $f$를 차례로 $n$번 적용한 점이다. $X \subseteq \mathbb{R}$일 때 함숫값의 [[power-of-a-real-number|거듭제곱]]은 $f(x)^n$으로 써서 $f^n(x)$와 구별한다.

**궤도.** $x \in X$에 대하여 집합 $\{f^n(x) : n \in \mathbb{Z},\ n \ge 0\}$을 $f$에 의한 $x$의 **궤도**(orbit)라 한다.

**고정점.** $f(p) = p$인 $p \in X$를 $f$의 **고정점**(fixed point)이라 한다. $X$가 거리공간이면 이것은 [[contraction-mapping|축소 사상과 고정점]]의 고정점과 같은 정의이다.

**불변.** $X$의 부분집합 $A$가 **$f$-불변**($f$-invariant)인 것은 정확히 $f(A) \subseteq A$일 때, 곧 모든 $x \in A$에서 $f(x) \in A$일 때이다.

**구간 사상.** $I$가 [[interval|구간]]이고 $f : I \to I$가 [[continuous-function|연속함수]]일 때 $f$를 $I$ 위의 **구간 사상**(interval map)이라 한다.

다음이 성립한다. 아래에서 $m$, $n$은 $0$ 이상인 정수이다.

1. (지수법칙) $f^{m+n} = f^m \circ f^n$이고 $(f^m)^n = f^{mn}$이다. 따라서 $f^m \circ f^n = f^n \circ f^m$이고 $f^{n+1} = f^n \circ f$이다.
2. (불변인 집합) $A \subseteq X$가 $f$-불변이면 $A$는 $f^n$-불변이다. 이때 $f|_A$를 $A$에서 $A$로의 함수로 보면 모든 $x \in A$에서 $(f|_A)^n(x) = f^n(x)$이다. $x$의 궤도는 $f$-불변이고, $x$를 원소로 갖는 $f$-불변인 집합은 모두 $x$의 궤도를 포함한다.
3. (연속) $X$가 [[topological-space|위상공간]]이고 $f$가 [[continuous-map|연속]]이면 $f^n$은 연속이다. $f$가 구간 $I$ 위의 구간 사상이면 $f^n$도 $I$ 위의 구간 사상이다.
4. (반복열) $x \in X$이면 [[banach-fixed-point-theorem|바나흐 고정점 정리]]에서처럼 $x_1 = x$, $x_{k+1} = f(x_k)$로 정한 반복열의 $k$번째 항은 $f^{k-1}(x)$이다. $X$가 위상공간이고 $p \in X$이면, $k$번째 항이 $f^k(x)$인 [[sequence-in-a-space|수열]]이 $p$로 수렴하는 것은 정확히 이 반복열이 $p$로 수렴할 때이다. 이때 "$f^n(x)$가 $p$로 수렴한다"고 한다.
5. (극한은 고정점) $X$가 [[hausdorff-space|하우스도르프 공간]]이고 $f$가 연속이며 $x \in X$에 대하여 $f^n(x)$가 $p \in X$로 수렴하면 $p$는 $f$의 고정점이다.
6. (전단사인 경우) $f$가 전단사, 곧 [[symmetric-group|대칭군]] $S_X$의 원소이면 위의 $f^n$은 $S_X$에서의 [[power-in-a-group|거듭제곱]] $f^n$과 같다. 이때 정수 $k$와 $x \in X$에 거듭제곱의 값 $f^k(x)$를 대응시키는 함수는 군 $(\mathbb{Z}, +)$의 $X$ 위의 [[group-action|작용]]이고, 이 작용의 [[orbit-of-an-action|궤도]] $\mathbb{Z} \cdot x$는 [[orbits-of-a-permutation|치환의 궤도]] $O_f(x) = \{f^k(x) : k \in \mathbb{Z}\}$이다. $x$의 궤도 $\{f^n(x) : n \ge 0\}$은 $O_f(x)$의 부분집합이고, 같지 않을 수 있다.
7. (선형사상인 경우) $X$가 [[vector-space|벡터공간]]이고 $f$가 $X$에서 $X$로의 선형사상이면 위의 $f^n$은 [[power-of-linear-map|선형사상의 거듭제곱]] $f^n$과 같다.
:::

:::english
Functions and composition $g \circ f$ are as before, $i_X$ is the identity function on $X$, and $f|_A$ is the restriction of a function. Throughout, $X$ is a set and $f : X \to X$ is a function.

**Iterates.** Let $\mathcal{F}$ be the set of all functions from $X$ to $X$. Applying the recursion theorem to the function assigning $f \circ h \in \mathcal{F}$ to a natural number $m$ and $h \in \mathcal{F}$, there is exactly one function $u : \mathbb{N} \to \mathcal{F}$ with $u(1) = i_X$ and $u(m + 1) = f \circ u(m)$ for every natural number $m$. For an integer $n \ge 0$ we put $f^n = u(n + 1)$ and call it the **$n$th iterate** of $f$. Thus, for every integer $n \ge 0$,
$$
f^0 = i_X, \qquad f^{n+1} = f \circ f^n,
$$
and in particular $f^1 = f$ and $f^2 = f \circ f$. The point $f^n(x)$ is obtained from $x$ by applying $f$ successively $n$ times. When $X \subseteq \mathbb{R}$, powers of the value of the function are written $f(x)^n$ to distinguish them from $f^n(x)$.

**Orbits.** For $x \in X$ the set $\{f^n(x) : n \in \mathbb{Z},\ n \ge 0\}$ is called the **orbit** of $x$ under $f$.

**Fixed points.** A point $p \in X$ with $f(p) = p$ is called a **fixed point** of $f$. When $X$ is a metric space this is the same definition as in the entry on contraction mappings and fixed points.

**Invariance.** A subset $A$ of $X$ is **$f$-invariant** exactly when $f(A) \subseteq A$, that is, when $f(x) \in A$ for every $x \in A$.

**Interval maps.** When $I$ is an interval and $f : I \to I$ is a continuous function, $f$ is called an **interval map** on $I$.

The following hold. Below, $m$ and $n$ are integers with $m, n \ge 0$.

1. (Laws of exponents) $f^{m+n} = f^m \circ f^n$ and $(f^m)^n = f^{mn}$. Hence $f^m \circ f^n = f^n \circ f^m$ and $f^{n+1} = f^n \circ f$.
2. (Invariant sets) If $A \subseteq X$ is $f$-invariant, then $A$ is $f^n$-invariant. In that case, regarding $f|_A$ as a function from $A$ to $A$, we have $(f|_A)^n(x) = f^n(x)$ for every $x \in A$. The orbit of $x$ is $f$-invariant, and every $f$-invariant set having $x$ as an element contains the orbit of $x$.
3. (Continuity) If $X$ is a topological space and $f$ is continuous, then $f^n$ is continuous. If $f$ is an interval map on an interval $I$, then so is $f^n$.
4. (Sequence of iterates) For $x \in X$, the $k$th term of the sequence of iterates defined, as in the Banach fixed point theorem, by $x_1 = x$ and $x_{k+1} = f(x_k)$ is $f^{k-1}(x)$. If $X$ is a topological space and $p \in X$, then the sequence whose $k$th term is $f^k(x)$ converges to $p$ exactly when this sequence of iterates converges to $p$. In this case we say that "$f^n(x)$ converges to $p$".
5. (Limits are fixed points) If $X$ is a Hausdorff space, $f$ is continuous, and $f^n(x)$ converges to $p \in X$ for some $x \in X$, then $p$ is a fixed point of $f$.
6. (The bijective case) If $f$ is a bijection, that is, an element of the symmetric group $S_X$, then the $f^n$ above equals the power $f^n$ in $S_X$. In this case the function assigning to an integer $k$ and $x \in X$ the value $f^k(x)$ of the power is an action of the group $(\mathbb{Z}, +)$ on $X$, and the orbit $\mathbb{Z} \cdot x$ of this action is the orbit $O_f(x) = \{f^k(x) : k \in \mathbb{Z}\}$ of the permutation. The orbit $\{f^n(x) : n \ge 0\}$ of $x$ is a subset of $O_f(x)$ and need not be equal to it.
7. (The linear case) If $X$ is a vector space and $f$ is a linear map from $X$ to $X$, then the $f^n$ above equals the power $f^n$ of the linear map.
:::

## 직관

계산기에 수를 하나 넣고 같은 단추를 되풀이해 누르는 일을 떠올려 보세요. 처음 넣은 수가 $x$, 단추가 하는 일이 $f$, 단추를 $n$번 누른 뒤에 화면에 보이는 수가 $f^n(x)$입니다. 한 번도 누르지 않으면 넣은 수 그대로이므로 $f^0 = i_X$입니다. 궤도는 그동안 화면에 나타난 수를 모두 모은 집합입니다. 몇 번째에 나타났는지는 집합에 남지 않으므로, 차례가 필요할 때는 (4)의 수열을 씁니다.

$n$을 시각으로 읽으면 $f^n(x)$는 $x$에서 출발한 것이 시각 $n$에 있는 자리입니다. (1)의 $f^{m+n} = f^m \circ f^n$은 "$n$만큼 간 뒤 $m$만큼 더 간 자리는 $m + n$만큼 간 자리"라는 말입니다. 앞으로 가는 데는 $f$만 있으면 되지만, 뒤로 가려면 $f$가 전단사여야 합니다. 그래서 군의 작용의 궤도는 양쪽으로 간 자리를 모두 모으고, 이 항목의 궤도는 앞으로 간 자리만 모읍니다.

$f$-불변인 집합은 들어가면 나오지 못하는 방입니다. 방 안의 점은 $f$를 몇 번 적용해도 방 안에 있습니다. 밖의 점이 방으로 들어오는 것은 막지 않습니다.

(5)가 성립하는 까닭은 간단합니다. $f^n(x)$가 $p$에 다가가면 한 걸음 더 간 $f^{n+1}(x)$도 $p$에 다가갑니다. 그런데 $f$가 연속이면 $f^{n+1}(x) = f(f^n(x))$는 $f(p)$에도 다가가야 합니다. 극한이 하나뿐인 공간에서는 둘이 같을 수밖에 없습니다.

## 성질의 증명

:::proof
**1의 증명.** $n$을 고정하고 $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $f^{0+n} = f^n = i_X \circ f^n$이다. $f^{m+n} = f^m \circ f^n$이면 정의와 [[composition-is-associative|합성의 결합법칙]]에 의해
$$
\begin{aligned}
f^{(m+1)+n} &= f \circ f^{m+n} \\
&= f \circ (f^m \circ f^n) \\
&= (f \circ f^m) \circ f^n \\
&= f^{m+1} \circ f^n
\end{aligned}
$$
이다. 이로써 첫 등식이 $0$ 이상인 모든 $m$, $n$에서 성립한다. $m + n = n + m$이므로 $f^m \circ f^n = f^n \circ f^m$이고, $m = 1$로 두면 $f^{n+1} = f^n \circ f$이다.

둘째 등식은 $m$을 고정하고 $n$에 대한 귀납법으로 보인다. $(f^m)^0 = i_X = f^{m \cdot 0}$이다. $(f^m)^n = f^{mn}$이면 정의와 첫 등식에 의해 $(f^m)^{n+1} = f^m \circ (f^m)^n = f^m \circ f^{mn} = f^{m + mn} = f^{m(n+1)}$이다.

**2의 증명.** $x \in A$라 하고 "$f^n(x) \in A$이고 $(f|_A)^n(x) = f^n(x)$"를 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 값이 모두 $x$이다. $n$에서 성립하면 $f^{n+1}(x) = f(f^n(x))$는 $f^n(x) \in A$이고 $A$가 $f$-불변이므로 $A$의 원소이고, $(f|_A)^{n+1}(x) = f|_A\bigl(f^n(x)\bigr) = f^{n+1}(x)$이다. 이로써 처음 두 문장을 얻는다.

$x$의 궤도의 원소 $f^n(x)$에서 $f(f^n(x)) = f^{n+1}(x)$도 궤도의 원소이므로 궤도는 $f$-불변이다. $A$가 $f$-불변이고 $x \in A$이면 방금 보인 것에 의해 $0$ 이상인 모든 $n$에서 $f^n(x) \in A$이므로 $A$는 $x$의 궤도를 포함한다.

**3의 증명.** $f^0 = i_X$는 연속이다($i_X^{-1}(U) = U$). $f^n$이 연속이면 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f^{n+1} = f \circ f^n$은 연속이다. 구간 사상에서는 [[continuous-function]]의 (4)에 의해 $i_I$가 연속함수이고, [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $f^n : I \to I$가 연속함수이면 $f \circ f^n$도 연속함수이다. 두 경우 모두 귀납법으로 끝난다.

**4의 증명.** $f^{1-1}(x) = x = x_1$이고, $x_k = f^{k-1}(x)$이면 $x_{k+1} = f(f^{k-1}(x)) = f^k(x)$이므로 귀납법에 의해 첫 문장이 성립한다. $k$번째 항이 $f^k(x) = x_{k+1}$인 수열은 반복열의 $1$-꼬리이므로, 둘째 문장은 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)이다.

**5의 증명.** $y_k = f^k(x)$라 하자. $(y_k)$가 $p$로 수렴하고 $f$가 연속이므로 [[continuity-preserves-convergence|연속함수와 수렴]]의 (2)에 의해 $k$번째 항이 $f(y_k) = y_{k+1}$인 수열은 $f(p)$로 수렴한다. 이 수열은 $(y_k)$의 $1$-꼬리이므로 [[sequence-in-a-space|위상공간의 수열과 수렴]]의 (6)에 의해 $p$로도 수렴한다. $X$는 하우스도르프 공간이므로 [[limit-unique-in-hausdorff]]의 (1)에 의해 $f(p) = p$이다.

**6의 증명.** 이 증명에서 $S_X$에서의 $k$제곱을 $f^{[k]}$로 쓴다. $f^{[0]} = i_X = f^0$이다. $f^{[n]} = f^n$이면 [[power-in-a-group|군의 거듭제곱]]의 (2)와 $S_X$의 곱이 합성이라는 것([[symmetric-group|대칭군]]의 (1))에 의해 $f^{[n+1]} = f \circ f^{[n]} = f \circ f^n = f^{n+1}$이다. 따라서 $0$ 이상인 모든 $n$에서 두 뜻이 같다.

$f^{[0]}(x) = x$이고, [[laws-of-exponents|군의 지수법칙]]의 (1)에 의해 모든 정수 $k$, $l$에서 $f^{[k+l]}(x) = f^{[k]}\bigl(f^{[l]}(x)\bigr)$이다. 이것이 [[group-action|군의 작용]]의 조건 (i), (ii)이다. 이 작용에서 $x$의 궤도는 정의에 의해 $\{f^{[k]}(x) : k \in \mathbb{Z}\} = O_f(x)$이고, $0$ 이상인 정수도 정수이므로 $\{f^n(x) : n \ge 0\} \subseteq O_f(x)$이다. $\mathbb{Z}$ 위의 $f(x) = x + 1$에서는 $0$의 궤도가 $0$ 이상인 정수 전체이고, $f^{[-1]}(0) = -1$은 $O_f(0)$에 속하지만 $0$의 궤도에 속하지 않으므로 둘은 같지 않을 수 있다.

**7의 증명.** 선형사상의 거듭제곱을 $f^{\langle n \rangle}$으로 쓰면 $f^{\langle 0 \rangle} = i_X = f^0$이고, [[power-of-linear-map|선형사상의 거듭제곱]]의 (2)의 (i)에 의해 $f^{\langle n+1 \rangle} = f \circ f^{\langle n \rangle}$이다. 귀납법에 의해 $0$ 이상인 모든 $n$에서 $f^{\langle n \rangle} = f^n$이다.
:::

## 예시와 반례

:::example[실수 위의 곱하기와 더하기]
실수 $c$에 대하여 $f(x) = cx$로 정한 $f : \mathbb{R} \to \mathbb{R}$에서는 귀납법에 의해 $f^n(x) = c^n x$입니다. $c = \frac12$이면 $1$의 궤도는 $\{1, \frac12, \frac14, \dots\}$이고, [[geometric-sequence-limit]]의 (1)과 [[limit-of-sum-and-product]]의 (5)에 의해 모든 $x$에서 $f^n(x)$가 $0$으로 수렴합니다. $0$은 고정점입니다. $c = -1$이면 $f^2(x) = x$이므로 $1$의 궤도는 두 점 $\{1, -1\}$이고, $c = 0$이면 $n \ge 1$인 모든 $n$에서 $f^n(x) = 0$입니다. $c = 0$일 때도 $f^0(x) = x$입니다.

$g(x) = x + 1$에서는 $g^n(x) = x + n$이고, 고정점이 없습니다.
:::

:::example[반복과 거듭제곱의 차이]
$f(x) = x^2$으로 정한 $f : \mathbb{R} \to \mathbb{R}$에서 $f^2(x) = f(x^2) = x^4$이고 $f^3(x) = f(x^4) = x^8$입니다. 귀납법으로 $f^n(x) = x^{2^n}$입니다. 이것은 함숫값의 거듭제곱 $f(x)^n = x^{2n}$과 다릅니다. $n = 3$이면 $f^3(2) = 256$이고 $f(2)^3 = 64$입니다.

집합 $\{x \in \mathbb{R} : 0 \le x \le 1\}$은 $f$-불변이고, $\{x \in \mathbb{R} : 0 \le x \le 2\}$는 $f(2) = 4$이므로 $f$-불변이 아닙니다. $[0, 1]$로 제한한 $f$는 $[0, 1]$ 위의 구간 사상입니다.
:::

:::counterexample[연속이 아닌 함수의 극한은 고정점이 아닐 수 있다]
$f : \mathbb{R} \to \mathbb{R}$를 $f(0) = 1$, $x \ne 0$이면 $f(x) = \frac{x}{2}$로 정합니다. $1$에서 출발하면 $f^n(1) = \left(\frac12\right)^n$이고 $0$에 닿지 않은 채 $0$으로 수렴합니다. 그러나 $f(0) = 1 \ne 0$이므로 극한 $0$은 고정점이 아닙니다. $f$는 $0$에서 연속이 아니어서 (5)를 쓸 수 없습니다.
:::

:::remark[구간 위의 두 가지 연속]
(3)–(5)의 "연속"과 "수렴"은 위상공간의 말입니다. $\mathbb{R}$의 부분집합에 보통 거리의 부분공간 거리를 주면 구간 사상의 연속은 [[continuity-agrees-with-analysis|구간 위의 두 가지 연속의 일치]]의 (2)에 의해 위상공간의 연속과 같고, 이 거리공간은 [[metric-space-is-hausdorff|거리공간의 하우스도르프 성질]]의 (1)에 의해 하우스도르프 공간입니다. 또 [[convergence-in-metric-spaces|거리공간의 수렴]]의 (2)에 의해, 구간 $I$의 점들의 수열이 $p \in I$로 수렴하는 것은 실수열로서 $p$로 수렴하는 것과 같습니다. 그래서 구간 사상에 (4)와 (5)를 그대로 쓸 수 있습니다.
:::

## 확인 질문

:::check[두 번 반복이 항등함수인 분수함수]
$X = \{x \in \mathbb{R} : x \ne 0\}$이고 $f(x) = \dfrac{3}{x}$일 때, 모든 $n \ge 0$에서 $f^n$을 구하고 $X$의 점의 궤도가 원소를 몇 개 갖는지 말해 보세요.

---

$f^2(x) = \dfrac{3}{3/x} = x$이므로 $f^2 = i_X$입니다. (1)에 의해 $k \ge 0$이면 $f^{2k} = (f^2)^k = i_X$이고 $f^{2k+1} = f^{2k} \circ f = f$입니다. 따라서 $x$의 궤도는 $\{x, \frac3x\}$입니다. $x = \frac3x$인 것은 $x^2 = 3$일 때이므로 $x = \sqrt3$과 $x = -\sqrt3$의 궤도는 원소가 하나이고, 나머지 점의 궤도는 원소가 둘입니다.
:::

:::check[불변인 두 집합의 합집합과 여집합]
$f : X \to X$이고 $A$, $B$가 $f$-불변이면 $A \cup B$와 $A \cap B$는 $f$-불변일까요? $X - A$는 어떨까요?

---

$x \in A \cup B$이면 $x$는 $A$나 $B$의 원소이고, $f(x)$는 그 집합에 다시 속하므로 $A \cup B$는 $f$-불변입니다. $x \in A \cap B$이면 $f(x) \in A$이고 $f(x) \in B$이므로 $A \cap B$도 $f$-불변입니다. 여집합은 그렇지 않을 수 있습니다. $f(x) = 0$인 $f : \mathbb{R} \to \mathbb{R}$에서 $A = \{0\}$은 $f$-불변이지만 $1 \in \mathbb{R} - A$이고 $f(1) = 0 \in A$입니다. 이것은 군의 작용에서 불변인 집합의 여집합이 늘 불변인 것과 다릅니다. 군의 작용에서는 원소마다 되돌리는 원소가 있기 때문입니다.
:::
