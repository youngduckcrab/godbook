---
title: 강한 분리와 열의 공간
title_en: Strong Separation and the Space of Sequences
aliases: [강한 분리 조건, 서로소인 조각으로 된 끌개, strong separation condition, SSC]
kind: theorem
field: dynamical-systems
msc: ["28A80", "37B10"]
level: undergrad
summary: 단사인 축소 사상들의 끌개에서 사상마다의 조각이 서로 만나지 않으면 끌개는 글자의 무한 열의 공간과 위상동형이고, 만나면 주소가 둘 이상인 점이 있다. 조각이 만나지 않을 때 끌개는 완전 비연결이고, 조각을 원래 크기로 펴는 사상은 이동 사상과 위상 켤레여서 혼돈이다.
requires: [iterated-function-system, injective-surjective-bijective, attractor-of-an-iterated-function-system, space-of-infinite-sequences-of-letters, address-map, homeomorphism, totally-disconnected-space, cluster-point-in-a-space, shift-map, topological-conjugacy, devaney-chaos, hausdorff-space, continuous-image-of-compact, distance-to-a-set, extreme-value-theorem-for-compact-spaces, connected-space, digit-sets-as-attractors]
proof: full
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "4절, Lemma 4.2 앞의 문단 (p.8)"
    checked: original
    note: "4절은 끌개의 조각들이 쌍마다 서로소인 것을 강한 분리 조건이라 부른다. 이 항목은 닮음사상에 한정하지 않고 완비 거리공간의 단사인 축소 사상에서 같은 이름을 쓴다."
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 3.4 (p.10), Theorem 3.7 (p.10–11)"
    checked: original
    note: "주소 사상과, 그것이 연속이고 글자를 앞에 붙이는 일을 사상으로 바꾼다는 것을 진술한다. 이 항목의 (1)–(3)은 그 위에서 이 사이트의 도구로 증명했다."
  - ref: semmes-hausdorff-measure
    loc: "20절의 마지막 문단 (p.19)"
    checked: original
    note: "글자가 유한 개이고 둘 이상인 열의 공간이 칸토어의 삼분 집합과 위상동형이라고 적는다. 글자가 둘이면 예시 '칸토어의 삼분 집합'에 (1)의 (i)을 쓴 것과 같다."
  - ref: nechba-hausdorff-measure-introduction
    loc: "4절, 성질 ii) (p.25–26)"
    checked: original
    note: "칸토어의 삼분 집합이 비가산임을, 주어진 수열의 점을 하나씩 피하는 구간의 감소열로 증명한다. (2)의 비가산이라는 결론의 한 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 [[iterated-function-system|축소사상계]]이고 **모든 $f_i$가 [[injective-surjective-bijective|단사]]**라 하자. $K$는 그 [[attractor-of-an-iterated-function-system|끌개]]이고, $S = \{1, \dots, N\}$이며, [[space-of-infinite-sequences-of-letters|열의 공간]] $S^{\mathbb{N}}$에서 $K$로 가는 $\operatorname{adr}$는 [[address-map|주소 사상]]이다. $K$에는 $X$의 부분공간 거리를 준다.

**강한 분리 조건.** $i \ne j$인 모든 $i, j \in S$에서 $f_i(K) \cap f_j(K) = \emptyset$이면 $\mathbf{f}$가 **강한 분리 조건**(strong separation condition)을 만족한다고 한다. $N = 1$이면 언제나 만족한다.

1. (주소가 하나뿐인 것) $\mathbf{f}$가 강한 분리 조건을 만족하는 것은 정확히 $\operatorname{adr}$가 단사일 때이다. 이때 다음이 성립한다.
   - (i) $\operatorname{adr} : S^{\mathbb{N}} \to K$는 [[homeomorphism|위상동형사상]]이다.
   - (ii) $u$, $v$가 길이가 같은 서로 다른 낱말이면 $f_u(K) \cap f_v(K) = \emptyset$이다. 모든 낱말 $u$에서 $f_u(K)$는 $K$에서 열린집합이면서 닫힌집합이다.
   - (iii) 실수 $\delta > 0$이 있어, $i \ne j$이고 $p \in f_i(K)$, $q \in f_j(K)$이면 $d(p, q) \ge \delta$이다.
2. (모양) $\mathbf{f}$가 강한 분리 조건을 만족하면 $K$는 [[totally-disconnected-space|완전 비연결]]이다. 여기에 $N \ge 2$이면 $K$에는 [[cluster-point-in-a-space|고립점]]이 없고 $K$는 비가산이다.
3. (펴는 사상) $\mathbf{f}$가 강한 분리 조건을 만족한다고 하자. $p \in K$에 대하여 $p \in f_i(K)$인 하나뿐인 $i$를 잡아, $f_i(q) = p$인 하나뿐인 $q \in K$를 $T(p)$로 정한다. $T : K \to K$는 연속이고, $\operatorname{adr}$는 [[shift-map|이동 사상]]을 $T$로 옮기는 [[topological-conjugacy|위상 켤레]]이다. $N \ge 2$이면 $T$는 [[devaney-chaos|데바니의 뜻으로 혼돈]]이다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$, and **every $f_i$ is injective**. $K$ is its attractor, $S = \{1, \dots, N\}$, and $\operatorname{adr}$, from the space $S^{\mathbb{N}}$ of sequences to $K$, is the address map. $K$ carries the subspace metric of $X$.

**Strong separation condition.** If $f_i(K) \cap f_j(K) = \emptyset$ for all $i, j \in S$ with $i \ne j$, then $\mathbf{f}$ is said to satisfy the **strong separation condition**. For $N = 1$ it is always satisfied.

1. (Uniqueness of addresses) $\mathbf{f}$ satisfies the strong separation condition if and only if $\operatorname{adr}$ is injective. In this case the following hold.
   - (i) $\operatorname{adr} : S^{\mathbb{N}} \to K$ is a homeomorphism.
   - (ii) If $u$, $v$ are distinct words of the same length, then $f_u(K) \cap f_v(K) = \emptyset$. For every word $u$, $f_u(K)$ is both open and closed in $K$.
   - (iii) There is a real number $\delta > 0$ such that $d(p, q) \ge \delta$ whenever $i \ne j$, $p \in f_i(K)$ and $q \in f_j(K)$.
2. (Shape) If $\mathbf{f}$ satisfies the strong separation condition, then $K$ is totally disconnected. If moreover $N \ge 2$, then $K$ has no isolated points and $K$ is uncountable.
3. (The expanding map) Suppose that $\mathbf{f}$ satisfies the strong separation condition. For $p \in K$ take the unique $i$ with $p \in f_i(K)$ and let $T(p)$ be the unique $q \in K$ with $f_i(q) = p$. Then $T : K \to K$ is continuous and $\operatorname{adr}$ is a topological conjugacy from the shift map to $T$. If $N \ge 2$, then $T$ is chaotic in the sense of Devaney.
:::

## 직관

끌개의 점마다 주소가 있지만 한 점에 주소가 여러 개일 수 있습니다. 주소가 여러 개인 까닭은 조각들이 만나기 때문입니다. 첫 글자가 다른 두 주소가 같은 점을 가리키면 그 점은 두 조각에 함께 있습니다. 첫 글자들이 같다가 나중에 갈라지는 두 주소라면, 공통인 앞부분의 사상을 거꾸로 풀어서 갈라지는 자리가 첫 글자가 되도록 할 수 있습니다. 이때 사상이 단사라는 것을 씁니다.

조각들이 떨어져 있으면 주소와 점이 하나씩 짝지어지고, 끌개는 모양에 상관없이 위상적으로 언제나 글자의 무한 열의 공간입니다. $\mathbb{R}$에 있든 $\mathbb{R}^3$에 있든 글자의 개수만 같으면 위상적으로 같은 공간입니다.

(3)의 $T$는 조각 하나를 전체 크기로 되돌리는 사상입니다. 주소로 보면 첫 글자를 지우는 일입니다. 그래서 줄이는 사상들로 만든 집합 위에, 거꾸로 펼치면서 점들을 뒤섞는 사상이 저절로 생깁니다.

## 증명

:::idea
서로 다른 두 주소가 처음 갈라지는 자리까지 공통인 사상을 벗겨 내면, 문제는 첫 글자가 다른 두 주소로 줄어든다. 위상동형은 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 단사라는 것에서 나오고, 나머지는 열의 공간에서 아는 사실을 옮긴 것이다.
:::

:::hint
$\operatorname{adr}(x) = \operatorname{adr}(y)$이고 $x$와 $y$의 공통인 앞부분이 낱말 $w$이면 $\operatorname{adr}(x) = f_w(\operatorname{adr}(x'))$이다. $f_w$는 단사인가?
:::

:::hint
$\operatorname{adr}(ix) = f_i(\operatorname{adr}(x))$에서 $T(\operatorname{adr}(ix))$를 구한다.
:::

:::proof
[[attractor-of-an-iterated-function-system]]의 (1)과 (5)에 의해 $K = \operatorname{adr}(S^{\mathbb{N}})$이고 $f_u(K)$는 낱말 $u$로 시작하는 열의 점 전체이다. 단사의 합성은 단사이므로 모든 $f_u$는 단사이다.

**1의 증명.** $\operatorname{adr}$가 단사라 하자. $i \ne j$이면 첫 글자가 $i$인 열과 $j$인 열은 같을 수 없으므로 $f_i(K) \cap f_j(K) = \emptyset$이다.

거꾸로 강한 분리 조건이 성립하고 $x \ne y$라 하자. $x$와 $y$가 처음으로 다른 자리를 $m$이라 하고, 앞의 $m - 1$글자로 된 낱말을 $w$라 하자. $x = wx'$, $y = wy'$이고 $x'$과 $y'$의 첫 글자는 다르다. $\operatorname{adr}(x')$과 $\operatorname{adr}(y')$은 서로 만나지 않는 두 조각에 드므로 다르고, $f_w$가 단사이므로 [[address-map]]의 (2)에 의해 $\operatorname{adr}(x) = f_w(\operatorname{adr}(x')) \ne f_w(\operatorname{adr}(y')) = \operatorname{adr}(y)$이다.

(i) $S^{\mathbb{N}}$은 [[space-of-infinite-sequences-of-letters]]의 (5)에 의해 콤팩트이고, 거리공간 $X$는 [[hausdorff-space|하우스도르프 공간]]이며, $\operatorname{adr}$는 [[address-map]]의 (3)에 의해 연속이다. [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (ii)에 의해 $\operatorname{adr}$는 $S^{\mathbb{N}}$에서 상 $K$로의 위상동형사상이다.

(ii) $\operatorname{adr}$가 단사이고 $u$로 시작하는 열과 $v$로 시작하는 열은 같을 수 없으므로 $f_u(K)$와 $f_v(K)$는 만나지 않는다. $u$로 시작하는 열 전체의 집합 $[u]$는 [[space-of-infinite-sequences-of-letters]]의 (3)에 의해 열린집합이면서 닫힌집합이므로, 위상동형사상 $\operatorname{adr}$에 의한 상 $f_u(K)$도 $K$에서 그렇다.

(iii) $N = 1$이면 $\delta = 1$로 둔다. $N \ge 2$이고 $i \ne j$라 하자. $f_j(K)$는 콤팩트이므로 닫힌집합이고, $f_i(K)$의 점 $p$는 $f_j(K)$에 들지 않으므로 [[distance-to-a-set]]의 (5)에 의해 $\operatorname{dist}(p, f_j(K)) > 0$이다. 이 값은 같은 항목의 (3)에 의해 $p$에 대하여 연속이므로 공집합이 아닌 콤팩트 집합 $f_i(K)$ 위에서 [[extreme-value-theorem-for-compact-spaces|최솟값]] $\delta_{ij} > 0$을 갖는다. 유한 개인 $\delta_{ij}$의 최솟값을 $\delta$로 두면 된다.

**2의 증명.** $p, q \in K$가 서로 다르면 $p = \operatorname{adr}(x)$, $q = \operatorname{adr}(y)$이고 $x \ne y$이다. $x$와 $y$가 처음으로 다른 자리까지의 $x$의 앞부분을 $u$라 하면, (1)의 (ii)에 의해 $f_u(K)$는 $K$에서 열린집합이면서 닫힌집합이고 $p$를 원소로 갖지만 $q$는 갖지 않는다. $p$와 $q$를 모두 원소로 갖는 연결 부분집합이 있다면 [[connected-space|연결공간]]의 (4)의 (ii)에 의해 $f_u(K)$나 $K - f_u(K)$에 포함되어야 하는데, 어느 쪽도 그렇지 않다. 따라서 [[totally-disconnected-space]]의 (1)에 의해 $K$는 완전 비연결이다.

$N \ge 2$이면 [[space-of-infinite-sequences-of-letters]]의 (7)에 의해 $S^{\mathbb{N}}$은 비가산이고 고립점이 없다. $\operatorname{adr}$가 전단사이므로 $K$도 비가산이다. $p$가 $K$의 고립점이면 [[cluster-point-in-a-space|집적점과 고립점]]의 (2)에 의해 $\{p\}$가 $K$에서 열린집합이고, 위상동형사상에 의한 역상인 한 점 집합이 $S^{\mathbb{N}}$에서 열린집합이 되어 모순이다.

**3의 증명.** $K = f_1(K) \cup \dots \cup f_N(K)$이고 조각들이 서로 만나지 않으므로 $i$는 하나뿐이다. $f_i$가 단사이므로 $q$도 하나뿐이다. $x \in S^{\mathbb{N}}$이면 $x$는 첫 글자 $x_1$ 뒤에 $\operatorname{shift}(x)$를 붙인 열이므로 $\operatorname{adr}(x) = f_{x_1}(\operatorname{adr}(\operatorname{shift}(x)))$이고, 따라서
$$
T(\operatorname{adr}(x)) = \operatorname{adr}(\operatorname{shift}(x))
$$
이다. 곧 $T \circ \operatorname{adr} = \operatorname{adr} \circ \operatorname{shift}$이다. $\operatorname{adr}$가 위상동형사상이므로 $T = \operatorname{adr} \circ \operatorname{shift} \circ \operatorname{adr}^{-1}$이고, [[shift-map]]의 (2)에 의해 $\operatorname{shift}$가 연속이므로 $T$도 연속이다. 따라서 $\operatorname{adr}$는 위상 켤레이다. $N \ge 2$이면 [[devaney-chaos]]의 (6)에 의해 이동 사상은 혼돈이고, 같은 항목의 (2)에 의해 $T$도 혼돈이다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합]
$f_1(t) = \frac{t}{3}$, $f_2(t) = \frac{t + 2}{3}$의 끌개는 [[digit-sets-as-attractors|자릿수로 정한 집합]]의 (4)에 의해 칸토어의 삼분 집합 $C$입니다. $f_1(C) \subseteq \left[0, \frac13\right]$이고 $f_2(C) \subseteq \left[\frac23, 1\right]$이므로 강한 분리 조건이 성립하고, (1)의 (iii)의 $\delta$는 $\frac13$으로 잡을 수 있습니다. $T$는 왼쪽 조각에서 $T(t) = 3t$, 오른쪽 조각에서 $T(t) = 3t - 2$입니다. 숫자 $0$과 $2$로 쓴 3진법의 숫자 열에서 첫 숫자를 지우는 사상입니다.
:::

:::counterexample[조각이 한 점에서 만나는 경우]
$f_1(t) = \frac{t}{2}$, $f_2(t) = \frac{t + 1}{2}$의 끌개는 $[0, 1]$이고 두 조각은 $\frac12$에서 만납니다. 두 사상은 단사이지만 강한 분리 조건이 성립하지 않습니다. $\frac12$의 주소는 $1, 2, 2, 2, \dots$와 $2, 1, 1, 1, \dots$ 둘입니다. 끌개는 연결이므로 (2)의 결론도 성립하지 않습니다. 조각들이 겹치는 부분이 한 점뿐이어도 결론이 달라집니다.
:::

:::counterexample[단사가 아니면]
$\mathbb{R}$에서 $f_1$을 모든 점을 $0$으로 보내는 상수 사상, $f_2(t) = \frac{t + 2}{3}$라 합시다. 끌개는 $K = \{1\} \cup \left\{1 - 3^{-n} : n = 0, 1, 2, \dots\right\}$입니다. $f_1(K) = \{0\}$이고 $f_2(K)$는 $\frac23$ 이상인 점들이므로 두 조각은 만나지 않지만, 첫 글자가 $1$인 열은 모두 $0$의 주소입니다. $K$는 가산이고 $0$은 고립점입니다. 그래서 (1)과 (2)에서 단사라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[펴는 사상의 고정점]
강한 분리 조건이 성립할 때 $T$의 고정점은 몇 개일까요?

---

$N$개입니다. $T(p) = p$인 것은 $p \in f_i(K)$인 $i$에서 $f_i(p) = p$일 때이고, $f_i$의 고정점은 하나뿐이며 $K$에 속합니다. 조각들이 서로 만나지 않으므로 이 $N$개의 점은 서로 다릅니다. 주소로는 한 글자만 되풀이하는 열들입니다.
:::

:::check[끌개가 구간인 경우]
$N \ge 2$이고 $f_1, \dots, f_N$이 $\mathbb{R}$의 단사인 축소 사상이며 끌개가 닫힌구간 $[0, 1]$이라 합시다. 강한 분리 조건이 성립할 수 있을까요?

---

없습니다. 성립하면 (2)에 의해 $[0, 1]$이 완전 비연결이어야 하는데, $[0, 1]$은 서로 다른 두 점을 가진 연결집합입니다. 그래서 어떤 두 조각은 반드시 만납니다.
:::
