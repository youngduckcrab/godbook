---
title: 하와이 귀걸이
title_en: The Hawaiian Earring
aliases: [하와이 귀고리, 한 점에서 접하는 무한히 많은 원, Hawaiian earring, Hawaiian earring space]
kind: proposition
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 복소평면에서 중심이 1/n 이고 반지름이 1/n 인 원을 모든 자연수 n 에 대해 모은 집합은 콤팩트이고 경로연결이며 국소 경로연결이지만, 원들이 모두 만나는 점에서 반국소 단일연결이 아니다. 그래서 이 공간에는 보편 피복이 없다. 또 그 기본군에는 유한한 생성 집합이 없다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, finite-set, natural-numbers-are-infinite, pigeonhole-principle, number-of-functions, image-of-finite-set, real-order-axioms, archimedean-property, interval, group, group-homomorphism, number-groups, integers-modulo-n, subgroup-generated-by-a-subset, topological-space, neighborhood, closed-set, subspace-topology, continuous-map, composition-of-continuous-maps, homeomorphism, subspace-and-continuity, pasting-lemma, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, unit-circle-parametrization, complex-plane-as-metric-space, continuity-of-complex-operations, compact-space, compact-subsets-of-complex-plane, continuous-path, path-connected-space, continuous-image-of-path-connected, locally-path-connected-space, open-connected-sets-are-path-connected, circle-from-interval, path-homotopy, fundamental-group, induced-homomorphism, simply-connected-space, retraction, covering-map, exponential-covering-of-circle, fundamental-group-of-circle, maps-of-coverings, semilocally-simply-connected-space, covering-with-given-subgroup, universal-covering]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "7절 Example 7.7, p. 19"
    checked: original
    note: "출처는 이 공간을 원 C_{1/n} 들의 합집합으로 적고, 원의 무한 곱과 함께 'connected and locally path connected but not semi-locally simply connected' 이며 따라서 단일연결인 피복 공간이 없다고 증명 없이 적는다. 출처는 C_{1/n} 의 중심과 반지름을 이 예에서 다시 적지 않는다. 이 항목은 중심이 1/n 이고 반지름이 1/n 인 원으로 정한다. (2)의 국소 경로연결과 (4), (5)가 출처의 주장이고, (2)의 경로연결은 출처가 connected 라고만 적는 것을 경로연결로 진술한 것이다. 출처는 이어서 원들의 무한 쐐기에는 단일연결인 피복 공간이 있다고 적는다. 이 항목은 쐐기와의 비교를 진술하지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $\operatorname{Re}$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 부분공간 위상을 준다. 함수 $e(t) = \exp(2\pi i t)$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 수축사상은 [[retraction]], 반국소 단일연결은 [[semilocally-simply-connected-space|반국소 단일연결 공간]], 보편 피복은 [[universal-covering|보편 피복]]의 것이고, 생성 집합은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (1)의 것이다.

**하와이 귀걸이.** 자연수 $n$마다
$$
C_n = \{z \in \mathbb{C} : |z - 1/n| = 1/n\}
$$
으로 두고, 이 원들의 합집합
$$
\begin{aligned}
X = \{&z \in \mathbb{C} : z \in C_n \text{인} \\
&\text{자연수 } n \text{이 있다}\}
\end{aligned}
$$
를 **하와이 귀걸이**(Hawaiian earring)라 한다. 기호 $X$, $C_n$과 아래의 $r_n$, $c_n$은 이 항목에서만 이 뜻으로 쓴다.

1. (원들의 위치) $n$이 자연수이면 $0 \in C_n$이다. $0$이 아닌 복소수 $z$에 대하여 $z \in C_n$인 것은 정확히 $\operatorname{Re}(z^{-1}) = n/2$일 때이다. 따라서 $m \ne n$이면 $C_m \cap C_n = \{0\}$이다. 또 $z \in C_n$이면 $|z| \le 2/n$이다.
2. (위상의 성질) $X$는 $\mathbb{C}$의 콤팩트 부분집합이고, 경로연결 공간이며, 국소 경로연결 공간이다. 또 자연수 $n$마다 $C_n - \{0\}$은 $X$의 열린집합이다.
3. (원 하나로 가는 수축사상) 자연수 $n$마다, $C_n$의 점에서는 제자리에 있고 $X - C_n$의 점에서는 값이 $0$인 함수 $r_n : X \to C_n$은 수축사상이다. 또 $z$를 $1 - nz$로 보내는 함수 $C_n \to \mathbb{T}$는 $0$을 $1$로 보내는 위상동형사상이다.
4. (반국소 단일연결) $s \in [0, 1]$에서의 값이
   $$
   c_n(s) = \frac{1 - e(s)}{n}
   $$
   인 함수 $c_n$은 $0$에서의 $C_n$ 안의 닫힌 연속 경로이고, $0$의 상수 연속 경로와 $X$에서 경로 호모토픽이 아니다. $0$의 모든 근방은 어떤 $C_n$을 포함한다. 따라서 $X$는 $0$에서 반국소 단일연결이 아니다. $X$의 다른 모든 점에서는 반국소 단일연결이다.
5. (보편 피복이 없다) $X$의 보편 피복은 없다. 곧 $Y$가 단일연결 공간인 피복 사상 $p : Y \to X$는 없다.
6. (기본군) 자연수 $n$마다 준동형 $\varphi_n : \pi_1(X, 0) \to \mathbb{Z}$가 있어, $\varphi_n([c_n]) = 1$이고 $m \ne n$인 모든 자연수 $m$에서 $\varphi_n([c_m]) = 0$이다. $\pi_1(X, 0)$의 생성 집합 가운데 유한집합인 것은 없다.
:::

:::english
Complex numbers, the modulus, the circle $\mathbb{T}$, the function $e(t) = \exp(2\pi i t)$, retractions, semilocally simply connected spaces, universal coverings and generating sets are as in the corresponding entries. $\mathbb{C}$ has its metric topology and subsets have the subspace topology.

**The Hawaiian earring.** For each natural number $n$ let $C_n = \{z \in \mathbb{C} : |z - 1/n| = 1/n\}$. The union $X$ of all these circles is called the **Hawaiian earring**. The symbols $X$, $C_n$, $r_n$, $c_n$ have this meaning only in this entry.

1. (Position of the circles) $0 \in C_n$ for every natural number $n$. For a complex number $z \ne 0$ we have $z \in C_n$ exactly when $\operatorname{Re}(z^{-1}) = n/2$. Hence $C_m \cap C_n = \{0\}$ if $m \ne n$. If $z \in C_n$ then $|z| \le 2/n$.
2. (Topological properties) $X$ is a compact subset of $\mathbb{C}$, a path-connected space and a locally path-connected space. For each natural number $n$ the set $C_n - \{0\}$ is open in $X$.
3. (Retractions onto one circle) For each natural number $n$, the function $r_n : X \to C_n$ that fixes the points of $C_n$ and has value $0$ on $X - C_n$ is a retraction. The function $C_n \to \mathbb{T}$ sending $z$ to $1 - nz$ is a homeomorphism sending $0$ to $1$.
4. (Semilocal simple connectedness) The function $c_n$ with value $(1 - e(s))/n$ at $s \in [0, 1]$ is a loop at $0$ in $C_n$, and it is not path homotopic in $X$ to the constant path at $0$. Every neighbourhood of $0$ contains some $C_n$. Hence $X$ is not semilocally simply connected at $0$. At every other point of $X$ it is semilocally simply connected.
5. (No universal covering) $X$ has no universal covering; that is, there is no covering map $p : Y \to X$ with $Y$ simply connected.
6. (The fundamental group) For each natural number $n$ there is a homomorphism $\varphi_n : \pi_1(X, 0) \to \mathbb{Z}$ with $\varphi_n([c_n]) = 1$ and $\varphi_n([c_m]) = 0$ for every natural number $m \ne n$. No generating set of $\pi_1(X, 0)$ is a finite set.
:::

## 직관

원들이 모두 $0$에서 만나고 점점 작아집니다. $0$에 아무리 가까이 다가가도 그 안에 원이 통째로 들어 있습니다. 하나만이 아니라 어느 번호부터는 모두 들어 있습니다. 작은 원을 한 바퀴 도는 길은 크기는 작지만, 원에는 구멍이 있으므로 줄어들지 않습니다. 이것이 $0$에서 반국소 단일연결이 아니라는 말입니다.

줄어들지 않는다는 것을 확인할 때, 전체 공간에서 줄이는 방법을 모두 살펴볼 수는 없습니다. 대신 다른 원을 모두 $0$으로 눌러 원 하나만 남기는 함수 $r_n$을 씁니다. 전체 공간에서 줄어든다면 눌러 놓은 뒤에도 줄어들어야 하는데, 원 하나에서 한 바퀴 도는 길은 줄어들지 않는다는 것을 이미 압니다. $r_n$이 연속인 것은 $C_n$에서 $0$을 뺀 부분이 $X$에서 열려 있어, 다른 원의 점이 $0$ 말고는 $C_n$에 다가갈 수 없기 때문입니다.

보편 피복이 있다면 $0$의 둘레에 고르게 덮인 근방이 있고, 그 안의 작은 원 하나가 위층의 판에 그대로 옮겨져 있을 것입니다. 위층은 단일연결이므로 거기서 줄어들고, 그것을 내리면 아래에서도 줄어들어야 합니다. 작은 원이 줄어들지 않으니 그런 위층은 없습니다.

(6)의 $\varphi_n$은 $n$번째 원을 몇 바퀴 돌았는지 셉니다. 원마다 따로 셀 수 있으므로, 원소를 유한 개만 가지고는 이 셈을 모두 구별할 수 없습니다.

## 증명

:::idea
$0$이 아닌 $z$에서는 $z^{-1}$의 실수부가 어느 원 위에 있는지를 알려 준다. 이 식으로 원들의 위치와 열린집합을 읽는다. $r_n$은 닫힌집합 두 개에서 정한 함수를 이어 붙인 것이고, $r_n$이 유도하는 준동형으로 원의 기본군에 옮겨 가서 본다. 유한한 생성 집합이 없다는 것은 $\varphi_n$을 법 $2$로 본 뒤 비둘기집 원리를 쓴다.
:::

:::hint
$z \ne 0$일 때 $|z - 1/n| = 1/n$을 제곱해 풀고 $|z|^2$으로 나누십시오.
:::

:::hint
$z^{-1} = n/2 + iy$라 합시다. 실수부를 그대로 두고 허수부의 절댓값을 키워 가면 $z$는 어디로 움직입니까?
:::

:::hint
유한집합 $S$가 기본군을 생성한다면, $S$에서 $\mathbb{Z}_2$로 가는 함수는 유한 개입니다. 준동형은 무한히 많습니다.
:::

:::proof
아래에서 "반국소 (4)"는 [[semilocally-simply-connected-space|반국소 단일연결 공간]]의 번호이다.

**(1)의 증명.** $|0 - 1/n| = 1/n$이므로 $0 \in C_n$이다. 복소수 $z$에 대하여 $z = x + iy$($x$, $y$는 실수)이면
$$
\begin{aligned}
|z - 1/n|^2 &= (x - 1/n)^2 + y^2 \\
&= |z|^2 - 2x/n + 1/n^2
\end{aligned}
$$
이므로, $z \in C_n$인 것은 정확히 $|z|^2 = (2/n)\operatorname{Re} z$일 때이다. $z \ne 0$이면 $z^{-1} = \overline{z}/|z|^2$이므로 $\operatorname{Re}(z^{-1}) = \operatorname{Re} z / |z|^2$이고, 이 조건은 $\operatorname{Re}(z^{-1}) = n/2$와 같다. $z \ne 0$이 $C_m$과 $C_n$에 모두 들면 $m/2 = n/2$, 곧 $m = n$이다. $z \in C_n$이면 $|z|^2 = (2/n)\operatorname{Re} z \le (2/n)|z|$이므로 $|z| \le 2/n$이다($z = 0$이면 분명하다).

**(2)의 증명.** *콤팩트.* (1)에 의해 모든 $z \in X$에서 $|z| \le 2$이다. $X$가 $\mathbb{C}$의 닫힌집합임을 보인다. $w \in \mathbb{C} - X$라 하자. $0 \in X$이므로 $w \ne 0$이고, $r = |w|/2$로 두면 $r > 0$이다. $N \ge 2/r$인 자연수 $N$을 하나 잡고([[archimedean-property]]) $F = C_1 \cup \cdots \cup C_N$, 곧 $n \le N$인 $C_n$의 합집합이라 하자. $C_n$은 $z$에서의 값이 $|z - 1/n|$인 연속함수 $\mathbb{C} \to \mathbb{R}$에 의한 닫힌집합 $\{1/n\}$의 역상이므로 닫힌집합이고, 닫힌집합 유한 개의 합집합 $F$도 닫힌집합이다([[image-of-finite-set|유한집합의 상]], [[closed-set]]의 (4)). $w \notin F$이므로 $O = B(w, r) - F$는 $w$의 근방이다. $z \in O \cap X$라면 $z \in C_n$인 $n$이 있고 $z \notin F$이므로 $n > N$이며, $|z| \le 2/n < 2/N \le r$이다. 그러나 $|z| \ge |w| - |z - w| > 2r - r = r$이므로 모순이다. 따라서 $O \cap X = \emptyset$이고 $\mathbb{C} - X$는 열린집합이다. [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 $X$는 콤팩트이다.

*$C_n - \{0\}$은 $X$에서 열려 있다.* $X - \{0\}$은 $X$의 열린집합이고, $z$에서의 값이 $\operatorname{Re}(z^{-1})$인 함수 $g : X - \{0\} \to \mathbb{R}$는 연속이다([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), (4)와 (1)). (1)에 의해 $z \in C_m - \{0\}$이면 $g(z) = m/2$이므로
$$
\begin{aligned}
&C_n - \{0\} = \{z \in X - \{0\} : \\
&\quad n/2 - 1/4 < g(z) < n/2 + 1/4\}
\end{aligned}
$$
이다. 이것은 $X - \{0\}$의 열린집합이고, 따라서 $X$의 열린집합이다.

*$0$으로 가는 연속 경로.* $z \in C_m$이고 $z \ne 0$이라 하자. $z^{-1} = m/2 + iy$이다($y$는 실수). $y \ge 0$이면 $u = 1$, $y < 0$이면 $u = -1$로 두고, $t \in [0, 1]$에 대하여
$$
\sigma(t) = \frac{1 - t}{(1 - t)(m/2 + iy) + iut}
$$
로 정한다. $t < 1$이면 분모의 실수부 $(1 - t)m/2$가 양수이고 $t = 1$이면 분모는 $iu$이므로, 분모는 $0$이 아니고 $\sigma : [0, 1] \to \mathbb{C}$는 연속이다. $\sigma(0) = z$, $\sigma(1) = 0$이다. $t < 1$이면 $\sigma(t) \ne 0$이고
$$
\sigma(t)^{-1} = \frac{m}{2} + i\Bigl(y + \frac{ut}{1 - t}\Bigr)
$$
이므로 (1)에 의해 $\sigma(t) \in C_m$이다. $y$와 $u$은 부호가 어긋나지 않으므로 이 허수부의 절댓값은 $|y| + t/(1 - t) \ge |y|$이고, 따라서 $|\sigma(t)^{-1}| \ge |z^{-1}|$, 곧 $|\sigma(t)| \le |z|$이다. 이 부등식은 $t = 1$에서도 성립한다. 정리하면 $\sigma$는 $z$에서 $0$으로 가는 $C_m$ 안의 연속 경로이고 모든 $t$에서 $|\sigma(t)| \le |z|$이다. 이것을 (가)라 한다.

*경로연결.* (가)를 거꾸로 가면 $0$에서 $X$의 모든 점으로 가는 $X$의 연속 경로를 얻는다. [[path-connected-space|경로연결 공간]]의 (2)에 의해 $X$는 경로연결이다.

*$0$에서 국소 경로연결.* $N$이 $X$에서 $0$의 근방이면 $B(0, \varepsilon) \cap X \subseteq N$인 실수 $\varepsilon > 0$이 있다. $V = B(0, \varepsilon) \cap X$는 $0$의 근방이다. $z \in V$이고 $z \ne 0$이면 (가)의 연속 경로는 $|\sigma(t)| \le |z| < \varepsilon$이므로 $V$ 안에 있다. 따라서 $V$는 경로연결 부분집합이다.

*다른 점에서 국소 경로연결.* $z_0 \in C_n - \{0\}$이라 하자. 아래 (3)의 증명에서 보듯 $C_n$은 $\mathbb{T}$와 위상동형이다. $\mathbb{R}$은 국소 경로연결이고([[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (2)) $e : \mathbb{R} \to \mathbb{T}$와 위상동형사상 $C_n \to \mathbb{T}$는 피복 사상이므로, [[maps-of-coverings|피복 공간 사이의 사상]]의 (2)를 두 번 쓰면 $\mathbb{T}$와 $C_n$은 국소 경로연결이다. $N$이 $X$에서 $z_0$의 근방이면 $N \cap (C_n - \{0\})$은 $C_n$에서 $z_0$의 근방이므로, 그 안에 $C_n$에서 열려 있고 경로연결인 $V$로서 $z_0 \in V$인 것이 있다. $V$는 $C_n - \{0\}$의 열린집합이고 $C_n - \{0\}$은 $X$의 열린집합이므로 $V$는 $X$의 열린집합이다. 따라서 $X$는 $z_0$에서 국소 경로연결이다.

**(3)의 증명.** $h_n : C_n \to \mathbb{T}$를 $h_n(z) = 1 - nz$로 정한다. $|1 - nz| = n|z - 1/n|$이므로 $z \in C_n$이면 $h_n(z) \in \mathbb{T}$이고, $w \in \mathbb{T}$이면 $(1 - w)/n \in C_n$이다. $w$를 $(1 - w)/n$으로 보내는 함수 $\mathbb{T} \to C_n$은 $h_n$의 역함수이고 둘 다 연속이므로 $h_n$은 위상동형사상이다. $h_n(0) = 1$이다. 여기까지는 (2)를 쓰지 않았다.

$B_n = X - (C_n - \{0\})$으로 둔다. (2)에 의해 $B_n$은 $X$의 닫힌집합이고, $C_n$도 $X$의 닫힌집합이며, $X = C_n \cup B_n$이고 $C_n \cap B_n = \{0\}$이다. $r_n$은 $C_n$에서 항등함수이고 $B_n$에서 모든 값이 $0$이므로 두 제한이 연속이고, [[pasting-lemma]]의 (3)에 의해 연속이다. $C_n$의 점 $z$에서 $r_n(z) = z$이므로 $r_n$은 수축사상이다.

**(6)의 첫 문장의 증명.** $f_n = h_n \circ r_n : X \to \mathbb{T}$는 연속이고 $f_n(0) = 1$이다. [[fundamental-group-of-circle|원의 기본군]]의 동형사상 $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$로 $\varphi_n = \phi_0 \circ (f_n)_*$라 두면 이것은 $\pi_1(X, 0)$에서 $(\mathbb{Z}, +)$로 가는 준동형이다.

$c_m(s) = h_m^{-1}(e(s))$이므로 $c_m$은 $C_m$ 안의 연속 경로이고, $e(0) = e(1) = 1$이므로 $0$에서의 닫힌 연속 경로이다. 원의 기본군의 $\eta_1$은 $s$에서의 값이 $e(s)$인 닫힌 연속 경로이고 $\eta_0$은 $1$의 상수 연속 경로이다. $m = n$이면 $f_n(c_n(s)) = h_n(c_n(s)) = e(s)$이므로 $f_n \circ c_n = \eta_1$이고 $\varphi_n([c_n]) = \phi_0([\eta_1]) = 1$이다. $m \ne n$이면 (1)에 의해 $C_m \cap C_n = \{0\}$이므로 $C_m$의 모든 점에서 $r_n$의 값은 $0$이고, $f_n \circ c_m = \eta_0$이므로 $\varphi_n([c_m]) = \phi_0([\eta_0]) = 0$이다.

**(4)의 증명.** $c_n$이 $0$에서의 $C_n$ 안의 닫힌 연속 경로라는 것은 앞에서 보았다. $c_n$이 $0$의 상수 연속 경로와 $X$에서 경로 호모토픽이면 $[c_n]$은 $\pi_1(X, 0)$의 항등원이고 $\varphi_n([c_n]) = 0$이어야 하는데 $\varphi_n([c_n]) = 1$이다. 따라서 경로 호모토픽이 아니다.

$U$가 $X$에서 $0$의 근방이면 $B(0, \varepsilon) \cap X \subseteq U$인 실수 $\varepsilon > 0$이 있다. $n > 2/\varepsilon$인 자연수 $n$을 잡으면 (1)에 의해 $C_n$의 모든 점에서 $|z| \le 2/n < \varepsilon$이므로 $C_n \subseteq U$이다. $c_n$은 $0$에서의 $U$ 안의 닫힌 연속 경로이고 상수 연속 경로와 $X$에서 경로 호모토픽이 아니므로, $U$는 반국소 단일연결의 정의의 조건을 만족하지 않는다. $U$는 $0$의 아무 근방이었으므로 $X$는 $0$에서 반국소 단일연결이 아니다.

$z_0 \in X$이고 $z_0 \ne 0$이면 $z_0 \in C_n - \{0\}$인 $n$이 있고, (2)에 의해 $C_n - \{0\}$은 $z_0$의 근방이다. $h_n$은 이것을 $\mathbb{T} - \{1\}$로 옮기는 위상동형사상이고, $\mathbb{T} - \{1\}$은 $e(\tfrac{1}{2}) = -1$이므로 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 구간 $(0, 1)$과 위상동형이다. 구간은 단일연결이므로 $C_n - \{0\}$은 단일연결이고, 반국소 (4)의 (ii)에 의해 $X$는 $z_0$에서 반국소 단일연결이다.

**(5)의 증명.** (4)에 의해 $X$는 반국소 단일연결 공간이 아니다. [[universal-covering|보편 피복]]의 (2)에 의해 $X$의 보편 피복은 없다.

**(6)의 둘째 문장의 증명.** 유한집합 $S$가 $\pi_1(X, 0)$을 생성한다고 하자. 자연수 $n$마다 $a$를 $\mathbb{Z}_2$의 원소 $[\varphi_n(a)]$로 보내는 함수 $\psi_n : \pi_1(X, 0) \to \mathbb{Z}_2$는 준동형의 합성이므로 준동형이다([[group-homomorphism|군 준동형]]의 (4)와 (7)의 (i)). $S$에서 $\mathbb{Z}_2$로 가는 함수 전체의 집합은 유한집합이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 그 원소의 개수를 $k$라 하자. $n \in \{1, \dots, k + 1\}$을 $\psi_n$의 $S$로의 제한으로 보내는 함수는 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 단사가 아니므로, $m \ne n$이고 $S$의 모든 원소에서 $\psi_m$과 $\psi_n$의 값이 같은 $m$, $n$이 있다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)에 의해 $\psi_m = \psi_n$이다. 그러나 $\psi_n([c_n]) = [1]$이고 $\psi_m([c_n]) = [0]$이며 $\mathbb{Z}_2$에서 $[1] \ne [0]$이므로 모순이다.
:::

## 예시와 반례

:::example[$z^{-1}$의 실수부로 원 찾기]
$z = \tfrac{1}{2} + \tfrac{1}{2} i$이면 $z^{-1} = 1 - i$이므로 $\operatorname{Re}(z^{-1}) = 1 = 2/2$이고, (1)에 의해 $z \in C_2$입니다. 실제로 $|z - \tfrac{1}{2}| = |\tfrac{1}{2} i| = \tfrac{1}{2}$입니다. $z = 1$이면 $\operatorname{Re}(z^{-1}) = 1$이므로 역시 $C_2$의 점입니다. $z = \tfrac{4}{5}$이면 $\operatorname{Re}(z^{-1}) = \tfrac{5}{4}$이고 이것은 자연수의 절반이 아니므로 $z \notin X$입니다. $C_n$은 $0$ 말고 실수를 하나 더 지나는데, 그것은 $2/n$입니다.
:::

:::example[모든 원을 차례로 도는 닫힌 연속 경로]
$n$번째 원을 시간 구간 $J_n = [1 - \tfrac{1}{n},\, 1 - \tfrac{1}{n+1}]$에서 한 바퀴 도는 $\gamma : [0, 1] \to X$를 만들어 봅시다. $J_n$의 길이는 $\tfrac{1}{n(n+1)}$이므로 $s \in J_n$에서
$$
\gamma(s) = c_n\bigl(n(n+1)(s - 1 + \tfrac{1}{n})\bigr)
$$
로 두고 $\gamma(1) = 0$으로 둡니다. $J_n$의 두 끝에서 값이 $0$이므로 이웃한 식이 맞습니다. $s$가 $1$보다 작으면 그 둘레에서 유한 개의 식을 이은 것이어서 연속이고, $s \in J_n$에서 $|\gamma(s)| \le 2/n$이므로 $1$에서도 연속입니다.

$f_n = h_n \circ r_n$과의 합성 $f_n \circ \gamma$는 $J_n$ 밖에서 값이 $1$이고 $J_n$에서 원을 한 바퀴 돕니다. 이것의 $e$를 통한 들어올림은 $J_n$ 앞에서 $0$, $J_n$에서 $0$부터 $1$까지 일차식으로 커지고, 그 뒤로 $1$인 함수입니다. [[fundamental-group-of-circle|원의 기본군]]의 (5)에 의해 모든 자연수 $n$에서 $\varphi_n([\gamma]) = 1$입니다.

그래서 $[\gamma]$는 $[c_1], [c_2], \dots$의 전체가 생성하는 부분군에 들지 않습니다. 이 부분군의 원소는 $[c_m]$이나 그 역원 유한 개의 곱이므로, 쓰인 번호보다 큰 $n$에서는 $\varphi_n$의 값이 $0$이기 때문입니다. 원마다 한 바퀴씩 도는 것들만으로는 기본군이 생성되지 않습니다.
:::

:::counterexample[크기가 작은 닫힌 연속 경로]
$c_n$의 값은 모두 절댓값이 $2/n$ 이하이므로 $n$이 커지면 $c_n$은 $0$의 상수 연속 경로에 얼마든지 가까워집니다. 그래도 어느 $c_n$도 상수 연속 경로와 $X$에서 경로 호모토픽이 아닙니다. 상수 연속 경로에 가깝다는 것과 경로 호모토픽이라는 것은 다른 말입니다. $X$를 품는 $\mathbb{C}$에서는 $c_n$이 모두 줄어듭니다. (4)에 의해, 줄이는 동안에는 $X$에 들지 않는 점을 지날 수밖에 없습니다.
:::

## 확인 질문

:::check[$\varphi_n([c_1 \ast c_2])$는 얼마인가? $c_1 \ast c_2$는 상수 연속 경로와 $X$에서 경로 호모토픽인가?]
$\varphi_n$은 준동형이므로 값은 $\varphi_n([c_1]) + \varphi_n([c_2])$입니다. $n = 1$과 $n = 2$에서 $1$이고 $n \ge 3$에서 $0$입니다. $\varphi_1$의 값이 $0$이 아니므로 상수 연속 경로와 경로 호모토픽이 아닙니다.
:::

:::check[$X$의 경로연결 피복 공간이 하나도 없는가?]
아닙니다. 항등함수 $i_X$가 피복 사상이고 $X$는 경로연결입니다. [[covering-with-given-subgroup|부분군이 정하는 피복]]의 (6)의 (iii)이 말하는 대로 기본군 전체를 주는 피복은 있습니다. 없는 것은 항등원 하나로 이루어진 부분군을 주는 피복입니다.
:::

:::check[$X$에서 유한 개의 원만 남긴 $C_1 \cup \cdots \cup C_N$에서도 (4)의 논법이 $0$에서 통하는가?]
통하지 않습니다. (4)는 $0$의 모든 근방이 원 하나를 통째로 포함한다는 것을 썼습니다. 원이 $N$개뿐이면, 모든 $n \le N$에서 $C_n$의 점 $2/n$의 절댓값은 $2/N$ 이상이므로 $B(0, 2/N)$은 어느 원도 포함하지 않습니다.
:::
