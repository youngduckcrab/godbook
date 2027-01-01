---
title: 인과 순서와 시간 순서
title_en: Causal Order and Chronological Order
aliases: [인과 순서, 시간 순서, 빛으로 이어진 점, 인과 관계, causal order, causal relation, chronological order, chronological relation, lightlike related]
kind: definition
field: relativity
msc: ["83A05", "06A06"]
level: undergrad
summary: 시공간의 두 점의 차가 영이거나 미래 벡터일 때 앞의 점이 뒤의 점보다 인과 순서로 앞선다고 하고, 차가 미래 시간꼴일 때 시간 순서로 앞선다고 한다. 앞의 것은 부분순서이고 뒤의 것은 엄격한 부분순서이다. 차의 간격이 영인 관계는 추이적이지 않다. 평행이동과 양수배, 시간 방향을 지키는 로런츠 변환은 세 관계를 모두 지킨다.
requires: [minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, norm-in-inner-product-space, triangle-inequality-for-norm, partial-order, properties-of-relations, injective-surjective-bijective]
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.4절 From causal to affine structures, 세 관계의 정의와 이것을 지키는 변환, 식 (14), p.10"
    checked: original
    note: "출처는 차가 미래 인과인 것, 미래 시간꼴인 것, 미래 빛꼴인 것의 세 관계를 정의한다. 첫째는 partial-order relation, 둘째는 strict partial order 라 하고 셋째는 'not a partial order due to the lack of transitivity' 라고 적는다. 첫째 관계를 정하는 원뿔은 출처의 2.2절에서 꼭짓점을 뺀 것이므로 글자대로 읽으면 한 점이 자신보다 앞서지 않는다. 이 항목은 같은 점을 넣어 부분순서로 만든다. 출처의 셋째 관계는 미래 쪽의 빛꼴만 보고, 이 항목의 셋째 관계는 과거 쪽과 같은 점도 넣는다. (4)에서 평행이동, 확대, 시간 방향을 지키는 로런츠 변환이 관계를 지킨다는 것은 출처의 설명과 같다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/Causality/Basic.lean:107, 119; Physlib/Relativity/Causality/CausallyFollows.lean:151; PhyslibAlpha/Relativity/Causality/LightCone.lean:81, 94; PhyslibAlpha/Relativity/Poincare/Causality.lean:119, 127"
    checked: original
    note: "출처의 causallyFollows 는 같은 점을 넣은 인과 순서이다. CausallyFollows.lean:151 은 (2)의 추이성에 쓰는, 미래끼리의 합에 관한 보조정리이고, LightCone.lean:81 은 (1)의 첫째 판정, 94 는 반사성과 추이성이다. Causality.lean:119 와 127 은 (4)에서 시간 방향을 지키는 변환이 순서를 지키고 그렇지 않은 것이 뒤집는다는 부분이다. 출처의 부호수는 (+,−,…,−)이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.2절 Causality relations and the Lorentz group, 세 관계의 정의와 식 (98), p.30"
    checked: original
    note: "같은 저자의 다른 글에 실린 같은 정의와 설명이다. 셋째 관계가 추이적이지 않다는 것과 확대 변환이 세 관계를 지킨다는 것도 같다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 원소 $x = (x_0, \mathbf{x})$, 민코프스키 형식 $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류와 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이고, $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. 부분순서, 엄격한 부분순서, 전순서, 비교 가능은 [[partial-order|부분순서와 전순서]]의 뜻이다.

**세 관계.** $x, y \in \mathbb{R}^{1+n}$이라 하자.

- $x \preceq y$인 것은 정확히 $y = x$이거나 $y - x$가 미래 벡터일 때이다. 관계 $\preceq$를 **인과 순서**(causal order)라 한다.
- $x \ll y$인 것은 정확히 $y - x$가 미래 시간꼴 벡터일 때이다. 관계 $\ll$을 **시간 순서**(chronological order)라 한다.
- $x \sim_0 y$인 것은 정확히 $q(y - x) = 0$일 때이다. 이때 $x$와 $y$가 **빛으로 이어진다**(lightlike related)고 한다.

$x \prec y$는 "$x \preceq y$이고 $x \ne y$"를 뜻한다. 이것은 $x \ll y$와 다르다.

**두 방향으로 지키기.** $R$이 $\mathbb{R}^{1+n}$ 위의 관계이고 $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 [[injective-surjective-bijective|전단사]]라 하자. $f$가 $R$을 **두 방향으로 지킨다**는 것은 정확히, 모든 $x, y \in \mathbb{R}^{1+n}$에서 $x R y$인 것이 정확히 $f(x) R f(y)$일 때라는 것이다.

다음이 성립한다. 아래에서 $x, y, z \in \mathbb{R}^{1+n}$이다.

1. (성분으로 판정) $x \preceq y$인 것은 정확히 $\lVert \mathbf{y} - \mathbf{x} \rVert \le y_0 - x_0$일 때이다. $x \ll y$인 것은 정확히 $\lVert \mathbf{y} - \mathbf{x} \rVert < y_0 - x_0$일 때이다. $x \sim_0 y$인 것은 정확히 $\lVert \mathbf{y} - \mathbf{x} \rVert = |y_0 - x_0|$일 때이다.
2. (순서의 성질)
   - (i) $\preceq$는 $\mathbb{R}^{1+n}$ 위의 부분순서이고 전순서가 아니다.
   - (ii) $\ll$은 엄격한 부분순서이고, $x \ll y$이면 $x \prec y$이다.
   - (iii) $x \preceq y$이고 $y \ll z$이면 $x \ll z$이다. $x \ll y$이고 $y \preceq z$이면 $x \ll z$이다.
   - (iv) 모든 $x$, $y$에 대하여 $x \ll z$이고 $y \ll z$인 $z$가 있다.
3. (세 관계 사이의 관계)
   - (i) $x \sim_0 y$인 것은 정확히 $x$, $y$가 $\preceq$로 비교 가능하고 $x \ll y$도 $y \ll x$도 아닐 때이다.
   - (ii) $x$, $y$가 $\preceq$로 비교 가능하지 않은 것은 정확히 $y - x$가 공간꼴일 때이다.
   - (iii) $\sim_0$은 반사적이고 대칭적이지만 추이적이지 않다.
4. (지키는 변환) $c > 0$이 실수이고 $\Lambda \in \operatorname{O}(1, n)$이며 $a \in \mathbb{R}^{1+n}$이라 하고, $f(x) = c\Lambda x + a$로 두자. $f$는 전단사이고 $\sim_0$을 두 방향으로 지킨다. $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $f$는 $\preceq$와 $\ll$도 두 방향으로 지킨다. $\Lambda \notin \operatorname{O}^{+}(1, n)$이면 $f$는 두 순서를 뒤집는다. 곧 $x \preceq y$인 것은 정확히 $f(y) \preceq f(x)$일 때이고, $x \ll y$인 것은 정확히 $f(y) \ll f(x)$일 때이다.
:::

:::english
Let $n$ be a natural number. Elements $x = (x_0, \mathbf{x})$ of $\mathbb{R}^{1+n}$, the Minkowski form $\eta$ and $q$ are those of Minkowski space. Types of vectors and future vectors are those of timelike, lightlike and spacelike vectors, $\operatorname{O}(1, n)$ is the Lorentz group, and $\operatorname{O}^{+}(1, n)$ is the group of orthochronous Lorentz transformations. Partial order, strict partial order, total order and comparability have the meanings given in the entry on partial orders.

**Three relations.** Let $x, y \in \mathbb{R}^{1+n}$.

- $x \preceq y$ if and only if $y = x$ or $y - x$ is a future vector. The relation $\preceq$ is called the **causal order**.
- $x \ll y$ if and only if $y - x$ is a future timelike vector. The relation $\ll$ is called the **chronological order**.
- $x \sim_0 y$ if and only if $q(y - x) = 0$. In this case $x$ and $y$ are said to be **lightlike related**.

$x \prec y$ means "$x \preceq y$ and $x \ne y$". This is different from $x \ll y$.

**Preserving in both directions.** Let $R$ be a relation on $\mathbb{R}^{1+n}$ and let $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ be a bijection. We say that $f$ **preserves $R$ in both directions** if and only if, for all $x, y \in \mathbb{R}^{1+n}$, $x R y$ holds if and only if $f(x) R f(y)$ holds.

The following hold for $x, y, z \in \mathbb{R}^{1+n}$.

1. (Criterion by components) $x \preceq y$ if and only if $\lVert \mathbf{y} - \mathbf{x} \rVert \le y_0 - x_0$. $x \ll y$ if and only if $\lVert \mathbf{y} - \mathbf{x} \rVert < y_0 - x_0$. $x \sim_0 y$ if and only if $\lVert \mathbf{y} - \mathbf{x} \rVert = |y_0 - x_0|$.
2. (Order properties)
   - (i) $\preceq$ is a partial order on $\mathbb{R}^{1+n}$ and is not a total order.
   - (ii) $\ll$ is a strict partial order, and $x \ll y$ implies $x \prec y$.
   - (iii) If $x \preceq y$ and $y \ll z$, then $x \ll z$. If $x \ll y$ and $y \preceq z$, then $x \ll z$.
   - (iv) For all $x$ and $y$ there is $z$ with $x \ll z$ and $y \ll z$.
3. (Relations among the three)
   - (i) $x \sim_0 y$ if and only if $x$ and $y$ are comparable under $\preceq$ and neither $x \ll y$ nor $y \ll x$.
   - (ii) $x$ and $y$ are not comparable under $\preceq$ if and only if $y - x$ is spacelike.
   - (iii) $\sim_0$ is reflexive and symmetric but not transitive.
4. (Transformations that preserve them) Let $c > 0$ be a real number, $\Lambda \in \operatorname{O}(1, n)$ and $a \in \mathbb{R}^{1+n}$, and put $f(x) = c\Lambda x + a$. Then $f$ is a bijection and preserves $\sim_0$ in both directions. If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $f$ also preserves $\preceq$ and $\ll$ in both directions. If $\Lambda \notin \operatorname{O}^{+}(1, n)$, then $f$ reverses both orders. That is, $x \preceq y$ if and only if $f(y) \preceq f(x)$, and $x \ll y$ if and only if $f(y) \ll f(x)$.
:::

## 직관

어느 점에서 일어난 일이 다른 점에 영향을 주려면 무언가가 그리로 가야 합니다. 빛보다 빠른 것이 없다고 하면, $x$에서 보낸 것이 $y$에 닿으려면 걸린 시간 $y_0 - x_0$이 떨어진 거리 $\lVert \mathbf{y} - \mathbf{x} \rVert$ 이상이어야 합니다. 이것이 $x \preceq y$입니다. 빛보다 느린 것으로도 닿을 수 있으면 $x \ll y$이고, 빛으로만 닿을 수 있는 두 점은 빛으로 이어진다고 합니다.

인과 순서가 전순서가 아니라는 점이 이 순서의 특징입니다. 서로 영향을 줄 수 없는 두 점이 있고, 그런 두 점의 차가 공간꼴입니다. 그래도 두 점에서 함께 갈 수 있는 먼 미래의 점은 늘 있습니다.

빛으로 이어진다는 말은 "같은 무리에 든다"는 말처럼 들리지만 그렇지 않습니다. 빛을 거울로 되돌려 보내면 처음 자리의 나중 시각에 닿습니다. 보낸 점과 거울, 거울과 받은 점은 저마다 빛으로 이어지지만, 보낸 점과 받은 점은 가만히 기다린 사람이 잇습니다. 그래서 $\sim_0$은 동치관계가 아니고, 기호의 아래첨자 $0$은 간격 $q(y - x)$의 값이 $0$이라는 뜻입니다.

## 성질의 증명

:::proof
"인과의 ($k$)"는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 번호이다.

**(1)의 증명.** $v = y - x$로 두자. 인과의 (2)에 의해 $v$가 미래 벡터인 것은 정확히 $v_0 > 0$이고 $\lVert \mathbf{v} \rVert \le v_0$일 때이다. $\lVert \mathbf{v} \rVert \le v_0$이면 $v_0 \ge 0$이고, $v_0 = 0$이면 [[norm-in-inner-product-space|내적공간의 노름]]의 (1)에 의해 $\mathbf{v} = \mathbf{0}$, 곧 $v = 0$이다. 거꾸로 $v = 0$이면 $\lVert \mathbf{v} \rVert = 0 = v_0$이다. 따라서 $v$가 $0$이거나 미래 벡터인 것은 정확히 $\lVert \mathbf{v} \rVert \le v_0$일 때이다. $\lVert \mathbf{v} \rVert < v_0$이면 $v_0 > 0$이므로, 인과의 (2)에 의해 $v$가 미래 시간꼴인 것은 정확히 $\lVert \mathbf{v} \rVert < v_0$일 때이다. 마지막으로 $q(v) = \lVert \mathbf{v} \rVert^2 - |v_0|^2$이고 $0$ 이상인 두 실수가 같은 것은 정확히 제곱이 같을 때이다.

**(2)의 증명.** $x \preceq x$는 정의에서 나온다. $x \preceq y$이고 $y \preceq x$이면 (1)에 의해 $y_0 - x_0 \ge 0$이고 $x_0 - y_0 \ge 0$이므로 $y_0 = x_0$이고 $\lVert \mathbf{y} - \mathbf{x} \rVert \le 0$이어서 $x = y$이다. 추이성과 (iii)을 함께 보이자. [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
\lVert \mathbf{z} - \mathbf{x} \rVert &\le \lVert \mathbf{y} - \mathbf{x} \rVert + \lVert \mathbf{z} - \mathbf{y} \rVert
\end{aligned}
$$
이다. $x \preceq y$이고 $y \preceq z$이면 오른쪽은 $(y_0 - x_0) + (z_0 - y_0) = z_0 - x_0$ 이하이므로 (1)에 의해 $x \preceq z$이다. 두 가정 가운데 하나가 $\ll$이면 오른쪽은 $z_0 - x_0$보다 작으므로 $x \ll z$이다. 따라서 $\preceq$는 부분순서이고 (iii)이 성립한다. $0$과 $e_1$에서는 $\lVert \mathbf{e}_1 \rVert = 1$이 시간 성분의 차 $0$보다 크므로 (1)에 의해 $0 \preceq e_1$도 $e_1 \preceq 0$도 아니다. 곧 $\preceq$는 전순서가 아니다.

$x \ll y$이면 $y - x$는 미래 벡터이므로 $x \preceq y$이고, 시간꼴은 영벡터가 아니므로 $x \ne y$이다. 따라서 $x \prec y$이다. 특히 $x \ll x$는 성립하지 않는다. $x \ll y$이고 $y \ll z$이면 $x \preceq y$이므로 (iii)에 의해 $x \ll z$이다. 곧 $\ll$은 비반사적이고 추이적이다.

(iv)에서는 $x_0 + \lVert \mathbf{x} \rVert$와 $y_0 + \lVert \mathbf{y} \rVert$보다 큰 실수 $r$을 잡고 $z = (r, \mathbf{0})$으로 둔다. $\lVert \mathbf{0} - \mathbf{x} \rVert = \lVert \mathbf{x} \rVert < r - x_0$이므로 $x \ll z$이고, 마찬가지로 $y \ll z$이다.

**(3)의 증명.** $v = y - x$로 두자. $x$, $y$가 비교 가능한 것은 정확히 $v = 0$이거나 $v$나 $-v$가 미래 벡터일 때이다. 인과의 (2)와 (3)에 의해 인과 벡터는 미래이거나 과거이고, $v$가 과거 벡터인 것은 정확히 $-v$가 미래 벡터일 때이다. 따라서 비교 가능한 것은 정확히 $v = 0$이거나 $v$가 인과 벡터일 때, 곧 $q(v) \le 0$일 때이고, 비교 가능하지 않은 것은 정확히 $q(v) > 0$일 때이다. 이것이 (ii)이다. 또 $x \ll y$이거나 $y \ll x$인 것은 같은 까닭으로 정확히 $v$가 시간꼴일 때, 곧 $q(v) < 0$일 때이다. 따라서 비교 가능하고 $x \ll y$도 $y \ll x$도 아닌 것은 정확히 $q(v) = 0$일 때이고, 이것이 (i)이다.

(iii)에서 $q(0) = 0$이고 $q(x - y) = q(y - x)$이므로 $\sim_0$은 [[properties-of-relations|반사적이고 대칭적]]이다. $0$, $e_0 + e_1$, $2e_0$을 보자. $q(e_0 + e_1) = -1 + 1 = 0$이고 $q(2e_0 - (e_0 + e_1)) = q(e_0 - e_1) = 0$이지만 $q(2e_0) = -4$이다. 따라서 $0 \sim_0 e_0 + e_1$이고 $e_0 + e_1 \sim_0 2e_0$이지만 $0 \sim_0 2e_0$은 아니다.

**(4)의 증명.** 로런츠 군의 (2)에 의해 $\Lambda$는 역행렬을 가지므로 $f$는 전단사이고, 그 역함수의 $w$에서의 값은 $c^{-1}\Lambda^{-1}(w - a)$이다. $v = y - x$로 두면 $f(y) - f(x) = c\Lambda v$이고, 로런츠 군의 (1)에 의해 $q(c\Lambda v) = c^2 q(v)$이다. $c^2 > 0$이므로 $f$는 $\sim_0$을 두 방향으로 지킨다.

$\Lambda \in \operatorname{O}^{+}(1, n)$이라 하자. 시간 방향을 지키는 로런츠 변환의 (2), (3)에 의해 $\Lambda$와 $\Lambda^{-1}$은 미래 벡터를 미래 벡터로 보내고, 로런츠 군의 (4)에 의해 둘 다 벡터의 종류를 지킨다. $c > 0$이므로 인과의 (3)에 의해 $v$가 미래 벡터인 것은 정확히 $c\Lambda v$가 미래 벡터일 때이고, 미래 시간꼴에서도 그렇다. $v = 0$인 것은 정확히 $c\Lambda v = 0$일 때이므로 $f$는 $\preceq$와 $\ll$을 두 방향으로 지킨다.

$\Lambda \notin \operatorname{O}^{+}(1, n)$이라 하자. $q(-\Lambda x) = q(\Lambda x) = q(x)$이므로 $-\Lambda \in \operatorname{O}(1, n)$이고, 그 첫 행 첫 열의 성분은 $-\Lambda_{0,0}$이다. 시간 방향을 지키는 로런츠 변환의 (1)에 의해 $\Lambda_{0,0} \ne 0$이므로 $-\Lambda_{0,0} > 0$이고 $-\Lambda \in \operatorname{O}^{+}(1, n)$이다. 앞의 결과에 의해 $v$가 미래 벡터인 것은 정확히 $-c\Lambda v = f(x) - f(y)$가 미래 벡터일 때이고, 미래 시간꼴에서도 그렇다. 곧 $f$는 두 순서를 뒤집는다.
:::

## 예시와 반례

:::example[네 점을 견주기]
$n = 2$에서 $x = (0, 0, 0)$, $y = (5, 3, 4)$, $z = (6, 3, 4)$, $w = (1, 3, 4)$를 봅시다. $\lVert (3, 4) \rVert = 5$이므로 (1)에 의해 $x \preceq y$이지만 $x \ll y$는 아닙니다. 두 점은 빛으로 이어집니다. $z$는 $y$와 같은 자리의 $1$만큼 나중이므로 $y \ll z$이고, (2)의 (iii)에 의해 $x \ll z$입니다. 실제로 $5 < 6$입니다. $x$와 $w$는 비교할 수 없습니다. 거리는 $5$인데 시간의 차는 $1$뿐입니다.
:::

:::example[두 점보다 모두 나중인 점]
$x = (0, 0)$과 $y = (0, 6)$은 $n = 1$에서 비교할 수 없습니다. $z = (4, 3)$은 두 점에서 거리 $3$만큼 떨어져 있고 시간의 차는 $4$이므로 $x \ll z$이고 $y \ll z$입니다. 시각이 $3$보다 작거나 같은 점에서는 둘을 모두 시간 순서로 뒤따를 수 없습니다. $|z_1| < z_0$이고 $|6 - z_1| < z_0$이면 $6 \le |z_1| + |6 - z_1| < 2z_0$이기 때문입니다.
:::

:::counterexample[엄격한 부분과 시간 순서는 다르다]
$0 \prec e_0 + e_1$이지만 $0 \ll e_0 + e_1$은 아닙니다. $\prec$는 같은 점만 뺀 것이고 $\ll$은 빛으로 이어진 점까지 뺀 것입니다. $x \preceq y$이고 $y \preceq z$이며 $x \ne z$라고 해서 $x \ll z$인 것도 아닙니다. $0 \preceq e_0 + e_1 \preceq 2(e_0 + e_1)$을 보세요.
:::

:::counterexample[시각이 이르다고 인과 순서로 앞서지는 않는다]
$x = (0, 0)$이고 $y = (1, 2)$이면 $x_0 < y_0$이지만 $\lVert \mathbf{y} - \mathbf{x} \rVert = 2 > 1$이므로 $x \preceq y$가 아닙니다. 반대로 $x \prec y$이면 늘 $x_0 < y_0$입니다. 시각의 순서는 인과 순서보다 더 많은 두 점을 견주지만, 그것은 좌표를 고른 결과입니다.
:::

## 확인 질문

:::check[$x \sim_0 y$이고 $y \sim_0 z$이며 $x \preceq y \preceq z$이면 $x \preceq z$이다. 이때 $x \sim_0 z$일까?]
늘 그렇지는 않습니다. $0 \preceq e_0 + e_1 \preceq 2e_0$은 반례입니다. $x \ne y$, $y \ne z$이면, 미래 벡터의 합에 관한 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 (4)에 의해 $x \sim_0 z$인 것은 정확히 $y - x$와 $z - y$가 같은 방향일 때입니다. 빛이 꺾이지 않고 그대로 갔을 때입니다.
:::

:::check[$f(x) = -x$는 세 관계 가운데 어느 것을 지킬까?]
$-I_{n+1}$은 로런츠 변환이고 첫 성분이 $-1$이므로 $\operatorname{O}^{+}(1, n)$에 들지 않습니다. (4)에 의해 $\sim_0$은 두 방향으로 지키고 $\preceq$와 $\ll$은 뒤집습니다. 예컨대 $0 \ll e_0$이지만 $-e_0 \ll 0$입니다.
:::
