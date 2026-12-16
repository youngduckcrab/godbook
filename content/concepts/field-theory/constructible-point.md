---
title: 작도할 수 있는 점
title_en: Constructible Points
aliases: [바로 작도할 수 있는 점, 작도 열, 작도 가능한 점, Con, immediately constructible point, constructible from a set, ruler and compass construction]
kind: definition
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "복소수의 집합 Σ 의 두 점으로 그은 직선과 원 가운데 서로 다른 둘의 교점을 Σ 에서 바로 작도할 수 있는 점이라 하고, Σ 의 점이거나 앞의 점들과 Σ 에서 바로 작도할 수 있는 점을 차례로 늘어놓은 유한 열의 끝에 오는 점을 Σ 에서 작도할 수 있는 점이라 한다. {0, 1} 에서 작도할 수 있는 점 전체를 Con 으로 쓰고, 작도할 수 있는 점 넷 이하로 바로 작도한 점은 다시 Con 에 든다."
requires: [mathematical-induction, set, subset, real-number-arithmetic, absolute-value, square-root-exists, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points]
proof: full
sources:
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Digression 5.3.1 (p.77), immediately constructible 과 constructible 의 정의 (pp.77–78), 두 원의 교점 (1/2, ±√3/2) 를 적는 문단 (p.78), Proposition 5.3.9 의 증명 (p.80)"
    checked: original
    note: "출처(pp.77–78)는 점 C 가 Σ 에서 constructible 인 것을 'a finite sequence C₁, …, C_n = C of points such that C_i is immediately constructible from Σ ∪ {C₁, …, C_{i−1}} for each i' 가 있을 때로 정한다. 이 항목은 열의 항이 Σ 의 점이어도 되게 했다(그래서 Σ 의 점은 길이 1 인 열로 작도할 수 있다). 출처 Proposition 5.3.9 의 증명(p.80)은 '(x, y) is constructible from {(0, 0), (1, 0)} in n steps' 로 시작해 'If n = 0 then (x, y) is (0, 0) or (1, 0)' 라고 적어 Σ 의 점을 0 단계로 작도한 점으로 다루고, 'points constructible in < n steps' 로 귀납하지만 단계 수를 따로 정의하지 않는다. 이 항목은 단계 수 대신 열의 길이를 쓴다. 출처는 평면을 ℝ² 로 두고 Σ = {(0, 0), (1, 0)} 를 쓴다. 이 항목은 평면을 ℂ 로 두고 Σ = {0, 1} 로 Con 을 정한다. 확인 질문 '$\\Sigma = \\{0, 1\\}$에서 바로 작도할 수 있는 점은 모두 몇 개인가?' 의 1/2 ± (√3/2)i 는 출처 p.78 의 중심이 (0, 0) 이고 (1, 0) 을 지나는 원과 그 반대 원의 교점 (1/2, ±√3/2) 와 같은 점이다. 역사와 맥락의 첫 문단은 출처 Digression 5.3.1(p.77)을 옮긴 것이다."
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 첫 문단들 (p.270), Constructible Numbers 의 정의 (p.271)"
    checked: original
    note: "출처(p.271)는 실수 α 를 'a line segment of length |α| in a finite number of steps from a segment of unit length' 를 자와 컴퍼스로 작도할 수 있을 때 constructible 이라 하고, 단계가 무엇인지는 정의하지 않는다. 출처의 작도할 수 있는 수는 실수이고 길이로 정의되며, 이 항목은 출처 Leinster 를 따라 복소수(점)의 열로 정의한다. 역사와 맥락의 둘째 문단은 출처 p.270 의 첫 문단들을 옮긴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 Judson 정리 21.43 의 오식 대조, 바로 작도할 수 있는 점의 셈과 ω₈ 의 차수, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
직선, 원, "$a$, $b$를 지나는 직선", "중심이 $a$이고 $b$를 지나는 원"은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이다. 복소수와 체 $\mathbb{C}$는 [[complex-number|복소수]]와 [[complex-field|복소수체]]의 것이다. 자연수 $m$에 대하여 복소수의 열 $z_1, \dots, z_m$은 $\{1, \dots, m\}$의 각 $k$에 복소수 $z_k$를 하나씩 대응시킨 것이다.

**$\Sigma$로 그은 직선과 원.** $\Sigma$를 $\mathbb{C}$의 부분집합이라 하자. $a, b \in \Sigma$이고 $a \ne b$일 때, $a$, $b$를 지나는 직선을 **$\Sigma$로 그은 직선**, 중심이 $a$이고 $b$를 지나는 원을 **$\Sigma$로 그은 원**이라 한다.

**바로 작도할 수 있는 점.** 복소수 $z$가 **$\Sigma$에서 바로 작도할 수 있는 점**(a point immediately constructible from $\Sigma$)인 것은 정확히 $\Sigma$로 그은 직선과 원 가운데 서로 다른 두 개가 모두 $z$를 원소로 가질 때이다. 곧 $z$가 $\Sigma$로 그은 서로 다른 두 직선의 교점이거나, $\Sigma$로 그은 서로 다른 두 원의 교점이거나, $\Sigma$로 그은 직선 하나와 원 하나의 교점일 때이다. 마지막 경우의 직선과 원은 두 점으로 정하는 직선과 원의 (4)에 의해 언제나 서로 다르다.

**작도할 수 있는 점.** 복소수 $z$가 **$\Sigma$에서 작도할 수 있는 점**(a point constructible from $\Sigma$)인 것은 정확히 자연수 $m$과 복소수의 열 $z_1, \dots, z_m$이 있어 $z_m = z$이고, $1 \le k \le m$인 모든 $k$에서
- $z_k \in \Sigma$이거나,
- $z_k$가 $\Sigma \cup \{z_1, \dots, z_{k-1}\}$에서 바로 작도할 수 있는 점일 때이다($k = 1$이면 이 집합은 $\Sigma$이다).

이런 열을 **$\Sigma$에서 $z$에 이르는 작도 열**이라 한다.

**작도할 수 있는 점 전체.** $\{0, 1\}$에서 작도할 수 있는 복소수 전체의 집합을 $\operatorname{Con}$으로 쓰고, $\operatorname{Con}$의 원소를 줄여 **작도할 수 있는 점**(constructible point)이라 한다.

다음이 성립한다. 아래에서 $\Sigma$, $\Sigma'$은 $\mathbb{C}$의 부분집합이다.

1. ($\Sigma$의 점과 바로 작도할 수 있는 점) $\Sigma$의 점과 $\Sigma$에서 바로 작도할 수 있는 점은 $\Sigma$에서 작도할 수 있다.
2. (집합을 키우기) $\Sigma \subseteq \Sigma'$이라 하자. $\Sigma$로 그은 직선과 원은 $\Sigma'$으로 그은 직선과 원이다. $\Sigma$에서 바로 작도할 수 있는 점은 $\Sigma'$에서 바로 작도할 수 있고, $\Sigma$에서 작도할 수 있는 점은 $\Sigma'$에서 작도할 수 있다.
3. (잇기) $s$가 자연수이고 복소수 $w_1, \dots, w_s$가 모두 $\Sigma$에서 작도할 수 있는 점이며, $z$가 $\Sigma \cup \{w_1, \dots, w_s\}$에서 작도할 수 있는 점이면, $z$는 $\Sigma$에서 작도할 수 있는 점이다.
4. ($\operatorname{Con}$)
   - (i) $0 \in \operatorname{Con}$이고 $1 \in \operatorname{Con}$이다.
   - (ii) $s$가 자연수이고 $w_1, \dots, w_s \in \operatorname{Con}$이며 $z$가 $\{0, 1, w_1, \dots, w_s\}$에서 작도할 수 있는 점이면 $z \in \operatorname{Con}$이다.
   - (iii) (작도할 수 있는 점 넷 이하에서 바로 작도한 점) $a, b, c, d \in \operatorname{Con}$이고(이 가운데 같은 것이 있어도 된다) $z$가 $\{a, b, c, d\}$에서 바로 작도할 수 있는 점이면 $z \in \operatorname{Con}$이다.
:::

:::english
Lines, circles, "the line through $a$ and $b$" and "the circle with centre $a$ passing through $b$" are as in "Lines and Circles Through Two Points". Complex numbers and the field $\mathbb{C}$ are as in "Complex Numbers" and "The Field of Complex Numbers". For a natural number $m$, a sequence $z_1, \dots, z_m$ of complex numbers assigns one complex number $z_k$ to each $k$ in $\{1, \dots, m\}$.

**Lines and circles drawn from $\Sigma$.** Let $\Sigma$ be a subset of $\mathbb{C}$. For $a, b \in \Sigma$ with $a \ne b$, the line through $a$ and $b$ is called a **line drawn from $\Sigma$**, and the circle with centre $a$ passing through $b$ is called a **circle drawn from $\Sigma$**.

**Immediately constructible points.** A complex number $z$ is **immediately constructible from $\Sigma$** exactly when two different ones among the lines and circles drawn from $\Sigma$ both contain $z$; that is, when $z$ is a point of intersection of two distinct lines drawn from $\Sigma$, of two distinct circles drawn from $\Sigma$, or of a line and a circle drawn from $\Sigma$. In the last case the line and the circle are always different, by (4) of "Lines and Circles Through Two Points".

**Constructible points.** A complex number $z$ is **constructible from $\Sigma$** exactly when there are a natural number $m$ and a sequence $z_1, \dots, z_m$ of complex numbers with $z_m = z$ such that for every $k$ with $1 \le k \le m$
- $z_k \in \Sigma$, or
- $z_k$ is immediately constructible from $\Sigma \cup \{z_1, \dots, z_{k-1}\}$ (for $k = 1$ this set is $\Sigma$).

Such a sequence is called a **construction sequence for $z$ from $\Sigma$**.

**All constructible points.** The set of all complex numbers constructible from $\{0, 1\}$ is written $\operatorname{Con}$, and the elements of $\operatorname{Con}$ are called **constructible points** for short.

The following hold. Below, $\Sigma$ and $\Sigma'$ are subsets of $\mathbb{C}$.

1. (Points of $\Sigma$ and immediately constructible points) Points of $\Sigma$ and points immediately constructible from $\Sigma$ are constructible from $\Sigma$.
2. (Enlarging the set) Let $\Sigma \subseteq \Sigma'$. Lines and circles drawn from $\Sigma$ are lines and circles drawn from $\Sigma'$. Points immediately constructible from $\Sigma$ are immediately constructible from $\Sigma'$, and points constructible from $\Sigma$ are constructible from $\Sigma'$.
3. (Chaining) If $s$ is a natural number, the complex numbers $w_1, \dots, w_s$ are all constructible from $\Sigma$, and $z$ is constructible from $\Sigma \cup \{w_1, \dots, w_s\}$, then $z$ is constructible from $\Sigma$.
4. ($\operatorname{Con}$)
   - (i) $0 \in \operatorname{Con}$ and $1 \in \operatorname{Con}$.
   - (ii) If $s$ is a natural number, $w_1, \dots, w_s \in \operatorname{Con}$, and $z$ is constructible from $\{0, 1, w_1, \dots, w_s\}$, then $z \in \operatorname{Con}$.
   - (iii) (Points immediately constructed from at most four constructible points) If $a, b, c, d \in \operatorname{Con}$ (some of them may coincide) and $z$ is immediately constructible from $\{a, b, c, d\}$, then $z \in \operatorname{Con}$.
:::

## 직관

종이 위에 점 몇 개가 찍혀 있다고 합시다. 할 수 있는 일은 찍힌 두 점으로 직선을 긋거나, 한 점에 컴퍼스의 바늘을 꽂고 다른 점에 연필을 대어 원을 긋는 것뿐입니다. 그렇게 그은 서로 다른 두 선이 만나는 곳에 새 점을 찍을 수 있고, 새 점은 다음 선을 긋는 데 쓸 수 있습니다. 작도 열은 이렇게 찍은 점들을 순서대로 적은 기록입니다. 열의 $k$번째 점은 처음 점들과 그 앞에 찍은 점들만으로 그은 두 선의 교점이어야 하고, 이 조건이 "자와 컴퍼스만 쓴다"를 정확히 옮긴 것입니다. 열은 유한하므로 작도는 늘 유한 번에 끝납니다.

처음에 찍힌 점이 둘 미만이면 아무 선도 그을 수 없습니다. 그래서 $\operatorname{Con}$은 두 점 $0$, $1$에서 시작합니다. 두 점 사이의 거리 $1$이 길이의 단위가 되고, $0$에서 $1$로 가는 방향이 실수축의 방향이 됩니다.

(3)과 (4)는 작도를 나누어 할 수 있다는 것입니다. 점 몇 개를 먼저 작도해 두면, 그 점들을 처음부터 찍혀 있던 것처럼 써도 됩니다. 작도 열을 이어 붙이면 되기 때문입니다. 특히 (4)의 (iii)에 의해, 작도할 수 있는 점 넷 이하로 그은 두 선의 교점은 작도할 수 있는 점입니다.

## 증명

:::idea
(1)과 (2)는 정의를 그대로 따른다. (3)은 $w$의 작도 열 뒤에 $z$의 작도 열을 이어 붙이는 것을 $w$가 하나일 때 보이고, $s$에 대한 귀납으로 하나씩 없앤다. (4)는 (1)–(3)을 $\Sigma = \{0, 1\}$에 쓴 것이다.
:::

:::hint
(3)에서 이어 붙인 열의 뒷부분의 항이 $w$ 자신이면, 그 항의 조건은 앞부분의 마지막 항($w$)이 만족하는 조건과 같습니다.
:::

:::proof
**1.** $z \in \Sigma$이거나 $z$가 $\Sigma$에서 바로 작도할 수 있는 점이면, 길이 $1$인 열 $z_1 = z$는 정의에서 $k = 1$인 조건을 만족하므로 $\Sigma$에서 $z$에 이르는 작도 열이다.

**2.** $a, b \in \Sigma$이고 $a \ne b$이면 $a, b \in \Sigma'$이므로, $\Sigma$로 그은 직선과 원은 $\Sigma'$으로 그은 직선과 원이다. 따라서 $\Sigma$로 그은 서로 다른 두 직선이나 원이 모두 $z$를 가지면, 그 둘은 $\Sigma'$으로 그은 서로 다른 두 직선이나 원이고 모두 $z$를 가진다. 곧 $\Sigma$에서 바로 작도할 수 있는 점은 $\Sigma'$에서 바로 작도할 수 있다. 이것을 $\Sigma \cup \{z_1, \dots, z_{k-1}\} \subseteq \Sigma' \cup \{z_1, \dots, z_{k-1}\}$에 쓰면, $\Sigma$에서 $z$에 이르는 작도 열의 각 항은 $\Sigma'$의 점이거나 $\Sigma' \cup \{z_1, \dots, z_{k-1}\}$에서 바로 작도할 수 있는 점이다. 따라서 그 열은 $\Sigma'$에서 $z$에 이르는 작도 열이다.

**3.** 먼저 $s = 1$인 경우, 곧 다음 (가)를 보인다.

(가) $w$가 $\Sigma$에서 작도할 수 있는 점이고 $z$가 $\Sigma \cup \{w\}$에서 작도할 수 있는 점이면, $z$는 $\Sigma$에서 작도할 수 있는 점이다.

$x_1, \dots, x_p$를 $\Sigma$에서 $w$에 이르는 작도 열, $y_1, \dots, y_q$를 $\Sigma \cup \{w\}$에서 $z$에 이르는 작도 열이라 하자. 길이 $p + q$인 열 $u_1, \dots, u_{p+q}$를 $1 \le k \le p$이면 $u_k = x_k$, $1 \le k \le q$이면 $u_{p+k} = y_k$로 정한다. $u_p = x_p = w$이고 $u_{p+q} = y_q = z$이다. 각 항이 작도 열의 조건을 만족함을 보인다.

- $1 \le k \le p$이면 $\{u_1, \dots, u_{k-1}\} = \{x_1, \dots, x_{k-1}\}$이므로, $u_k = x_k$의 조건은 $x_1, \dots, x_p$가 작도 열이라는 것에서 바로 나온다.
- $1 \le k \le q$이고 $y_k \in \Sigma$이면 $u_{p+k} \in \Sigma$이다.
- $1 \le k \le q$이고 $y_k = w$이면 $u_{p+k} = u_p$이다. $u_p$는 $\Sigma$의 점이거나 $\Sigma \cup \{u_1, \dots, u_{p-1}\}$에서 바로 작도할 수 있는 점이고, 이 집합은 $\Sigma \cup \{u_1, \dots, u_{p+k-1}\}$에 포함되므로 (2)에 의해 $u_{p+k}$는 $\Sigma$의 점이거나 $\Sigma \cup \{u_1, \dots, u_{p+k-1}\}$에서 바로 작도할 수 있는 점이다.
- $1 \le k \le q$이고 $y_k$가 $\Sigma \cup \{w\} \cup \{y_1, \dots, y_{k-1}\}$에서 바로 작도할 수 있는 점이면, $w = u_p$이고 $y_j = u_{p+j}$이므로 이 집합은 $\Sigma \cup \{u_1, \dots, u_{p+k-1}\}$에 포함된다. (2)에 의해 $u_{p+k}$는 그 집합에서 바로 작도할 수 있는 점이다.

$y_k$는 $\Sigma \cup \{w\}$의 점이거나 $\Sigma \cup \{w\} \cup \{y_1, \dots, y_{k-1}\}$에서 바로 작도할 수 있는 점이므로 위의 경우가 빠짐없다. 따라서 $u_1, \dots, u_{p+q}$는 $\Sigma$에서 $z$에 이르는 작도 열이고 (가)가 성립한다.

이제 $s$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "모든 복소수 $w_1, \dots, w_s$와 $z$에 대하여 (3)이 성립한다"를 보인다. $s = 1$이면 (가)이다. $s$에서 성립한다고 하고 $w_1, \dots, w_{s+1}$이 모두 $\Sigma$에서 작도할 수 있으며 $z$가 $\Sigma \cup \{w_1, \dots, w_{s+1}\}$에서 작도할 수 있다고 하자. $\Sigma_1 = \Sigma \cup \{w_1, \dots, w_s\}$로 두면 $\Sigma \subseteq \Sigma_1$이므로 (2)에 의해 $w_{s+1}$은 $\Sigma_1$에서 작도할 수 있고, $z$는 $\Sigma_1 \cup \{w_{s+1}\}$에서 작도할 수 있다. (가)를 $\Sigma_1$에 쓰면 $z$는 $\Sigma_1$에서 작도할 수 있다. 귀납 가정에 의해 $z$는 $\Sigma$에서 작도할 수 있다.

각 단계에서 쓰는 것은 "작도 열이 있다"는 명제 하나에서 열 하나를 잡는 것뿐이다.

**4.** (i) $0$과 $1$은 $\{0, 1\}$의 점이므로 (1)에 의해 $\{0, 1\}$에서 작도할 수 있다.

(ii) $\{0, 1, w_1, \dots, w_s\} = \{0, 1\} \cup \{w_1, \dots, w_s\}$이고 $w_1, \dots, w_s$는 $\{0, 1\}$에서 작도할 수 있으므로 (3)에 의해 $z$는 $\{0, 1\}$에서 작도할 수 있다.

(iii) $\{a, b, c, d\} \subseteq \{0, 1, a, b, c, d\}$이므로 (2)에 의해 $z$는 $\{0, 1, a, b, c, d\}$에서 바로 작도할 수 있고, (1)에 의해 그 집합에서 작도할 수 있다. (ii)를 $s = 4$, $w_1 = a$, $w_2 = b$, $w_3 = c$, $w_4 = d$로 두고 쓰면 $z \in \operatorname{Con}$이다.
:::

## 예시와 반례

:::example[$-1$, $2$, $3$에 이르는 작도 열]
$0$, $1$을 지나는 직선은 $\iota(t)$ 꼴의 수 전체입니다. 중심이 $0$이고 $1$을 지나는 원 위의 점은 $|z| = 1$인 $z$이고, 중심이 $1$이고 $0$을 지나는 원 위의 점은 $|z - 1| = 1$인 $z$입니다.

- $z_1 = -1 = \iota(-1)$은 직선 위에 있고 $|-1| = 1$이므로 첫째 원 위에 있습니다. 직선과 원은 서로 다르므로 $-1$은 $\{0, 1\}$에서 바로 작도할 수 있습니다.
- $z_2 = 2 = \iota(2)$는 직선 위에 있고 $|2 - 1| = 1$이므로 둘째 원 위에 있습니다. 따라서 $2$도 $\{0, 1\}$에서, 따라서 $\{0, 1, -1\}$에서 바로 작도할 수 있습니다.
- $z_3 = 3$은 직선 위에 있고, 중심이 $2$이고 $1$을 지나는 원($\{0, 1, -1, 2\}$로 그은 원) 위에 있습니다($|3 - 2| = |1 - 2| = 1$).

그래서 $-1$, $2$, $3$은 $\{0, 1\}$에서 $3$에 이르는 작도 열이고, $-1, 2, 3 \in \operatorname{Con}$입니다.
:::

:::counterexample[점이 하나뿐인 집합에서 시작하는 작도]
$a$가 복소수이고 $\Sigma = \{a\}$이면 서로 다른 두 점 $a$, $b \in \Sigma$가 없으므로 $\Sigma$로 그은 직선도 원도 없습니다. 그래서 $\Sigma$에서 바로 작도할 수 있는 점은 없습니다. $\Sigma$에서 $z$에 이르는 작도 열 $z_1, \dots, z_m$이 있으면, $k$에 대한 귀납으로 모든 항이 $a$입니다. $z_1, \dots, z_{k-1}$이 모두 $a$이면 $\Sigma \cup \{z_1, \dots, z_{k-1}\} = \{a\}$에서 바로 작도할 수 있는 점이 없으므로 $z_k \in \Sigma$, 곧 $z_k = a$이기 때문입니다. 따라서 $\{a\}$에서 작도할 수 있는 점은 $a$ 하나뿐입니다. $\Sigma$가 공집합이어도 같은 까닭으로 작도할 수 있는 점이 없습니다. 작도를 하려면 처음에 서로 다른 점이 둘 이상 있어야 합니다.
:::

## 역사와 맥락

Leinster 는 "자와 컴퍼스로 하는 작도"라는 흔한 말이 조금 어긋난다고 적습니다. 자에는 눈금이 있지만 고대 그리스의 문제에서는 눈금 없는 곧은 자만 쓰기로 되어 있고, Stewart 를 들어 눈금이 있거나 눈금을 새길 수 있는 곧은 자로는 세 문제를 모두 풀 수 있다고 적습니다(5.3절, p.77).

Judson 은 각의 삼등분, 원과 넓이가 같은 정사각형, 부피가 두 배인 정육면체의 세 문제를 들고, 이것들이 2000년 넘게 수학자들을 괴롭힌 끝에 모두 불가능하다고 밝혀졌으며 그 답이 추상대수에서 왔다고 적습니다. 곧은 자는 두 점을 지나는 직선을 긋는 도구일 뿐 길이를 재지 못한다는 것도 적습니다(21.3절, p.270).

## 확인 질문

:::check[$i$는 $\{0, 1\}$에서 바로 작도할 수 있는 점인가?]
아닙니다. $\{0, 1\}$로 그은 직선과 원은 $0$, $1$을 지나는 직선, $1$, $0$을 지나는 직선, 중심이 $0$이고 $1$을 지나는 원, 중심이 $1$이고 $0$을 지나는 원입니다. 두 직선은 각각 $\iota(t)$, $1 + \iota(t)(0 - 1) = \iota(1 - t)$ 꼴의 수 전체이므로 실수인 복소수만 가지고, $\operatorname{Im} i = 1$이므로 $i$는 두 직선 위에 있지 않습니다. $|i - 1|^2 = 1 + 1 = 2$이므로 $i$는 중심이 $1$이고 $0$을 지나는 원 위에도 없습니다. $i$를 가지는 것은 중심이 $0$인 원 하나뿐이므로, 서로 다른 두 개가 $i$를 가지지 않습니다.
:::

:::check[$\Sigma = \{0, 1\}$에서 바로 작도할 수 있는 점은 모두 몇 개인가?]
여섯 개입니다: $-1$, $0$, $1$, $2$, $1/2 + (\sqrt{3}/2)i$, $1/2 - (\sqrt{3}/2)i$. 앞 질문의 답처럼 두 직선은 모두 실수인 복소수 전체이므로 같은 직선이고, $\{0, 1\}$로 그은 서로 다른 직선과 원은 그 직선 $\iota(\mathbb{R})$, 원 $|z| = 1$, 원 $|z - 1| = 1$의 셋입니다. 두 원은 중심이 다르므로 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (5)에 의해 서로 다릅니다.

- 직선과 첫째 원: $|\iota(t)| = |t| = 1$이면 $t = \pm 1$이므로 교점은 $1$, $-1$입니다.
- 직선과 둘째 원: $|t - 1| = 1$이면 $t = 0$ 또는 $t = 2$이므로 교점은 $0$, $2$입니다.
- 두 원: $z\overline{z} = 1$이고 $(z - 1)(\overline{z} - 1) = 1$이면 빼서 $z + \overline{z} = 1$, 곧 $\operatorname{Re} z = 1/2$이고, $(\operatorname{Im} z)^2 = 1 - 1/4 = 3/4$이므로 $\operatorname{Im} z = \pm\sqrt{3}/2$입니다. 거꾸로 이 두 수는 두 원 위에 있습니다.
:::
