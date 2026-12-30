---
title: 망델브로 집합과 채워진 줄리아 집합의 연결
title_en: Connected Filled Julia Sets
aliases: [채워진 줄리아 집합이 연결일 조건, 임계점의 궤도와 연결, connectedness of filled Julia sets, connected Julia set criterion]
kind: theorem
field: dynamical-systems
msc: ["37F10", "37F46"]
level: undergrad
summary: "c 가 망델브로 집합의 원소이면 z²+c 의 채워진 줄리아 집합이 연결임을 증명한다. c 를 원소로 갖는 영역은 z²+c 로 되돌려도 영역이라는 보조정리를 쓰고, 원판의 역상들이 차례로 단일연결 영역임을 보인 다음 연결인 콤팩트 집합의 감소열로 교집합을 잡는다."
requires: [filled-julia-set, mandelbrot-set, complex-number, modulus-of-complex-number, complex-plane-as-metric-space, connected-space, zero-derivative-on-a-region, cauchy-theorem-for-simply-connected-regions, complex-derivative-rules, complex-derivative, open-mapping-theorem, nth-roots-of-complex-numbers, continuous-image-of-connected, subspace-topology, compact-subsets-of-complex-plane, maximum-modulus-principle, complement-criterion-for-simple-connectedness, union-of-connected-sets, completeness-of-hausdorff-distance]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "§17, 17.3 Theorem 과 그 증명 (PDF p.87, 절 안의 쪽 17-2)"
    checked: original
    note: "출처는 차수가 2 이상인 다항함수에 대하여, 유한한 임계점이 모두 채워진 줄리아 집합에 들면 채워진 줄리아 집합과 줄리아 집합이 연결임을 보인다. (3)은 z²+c 의 채워진 줄리아 집합에 대한 부분이다. 줄리아 집합의 연결은 이 항목에서 다루지 않는다. 출처의 증명은 그린 함수의 임계점과 리만–후르비츠 공식(17.2)을 쓴다. 이 항목은 그 둘을 쓰지 않고, 원판의 역상이 연결이라는 것을 열린 사상 정리로 증명한다."
  - ref: milnor-one-complex-variable
    loc: "Appendix F (PDF p.116, 절 안의 쪽 F-1)"
    checked: original
    note: "출처는 M 을 정의하면서, 채워진 줄리아 집합이 임계점 0 을 원소로 갖는 것이 채워진 줄리아 집합이 연결이라는 것과 같다고 괄호 안에 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 망델브로 집합 $\operatorname{Mand}$는 [[mandelbrot-set|망델브로 집합]]의 것이다. 복소수는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다.

아래에서 $c$는 복소수이고, $\rho$는 $2 < \rho$이고 $|c| < \rho$인 실수이다. $0$ 이상인 정수 $m$에 대하여 $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 (2)의 것이다.

1. ($c$를 원소로 갖는 영역의 역상) $V$가 $\mathbb{C}$의 영역이고 $c \in V$이면 $\{z \in \mathbb{C} : f_c(z) \in V\}$는 $0$을 원소로 갖는 영역이다.
2. (원판의 역상의 모양) $m$이 $0$ 이상인 정수라 하자.
   - (i) $\mathbb{C} - D_m$은 $\mathbb{C}$의 연결 부분집합이다.
   - (ii) $m = 0$이거나 $c \in D_{m-1}$이면 $D_m$은 공집합이 아니고 유계인 단일연결 영역이다.
3. (**채워진 줄리아 집합의 연결**) $c \in \operatorname{Mand}$이면 모든 $D_m$은 단일연결 영역이고 $\mathrm{K}_c$는 연결 부분집합이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$, and the Mandelbrot set $\operatorname{Mand}$ is that of the entry on the Mandelbrot set. Complex numbers, moduli, and the metric and topology of $\mathbb{C}$ are those of the entries on complex numbers, the modulus, and the metric of the complex plane. Connected subsets, regions and simply connected regions are those of the entries on connected spaces, on regions and functions with zero derivative, and on Cauchy's theorem for simply connected regions.

Below, $c$ is a complex number and $\rho$ is a real number with $2 < \rho$ and $|c| < \rho$. For an integer $m \ge 0$, $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$ is the set of (2) of the entry on the filled Julia set.

1. (Preimage of a region containing $c$) If $V$ is a region of $\mathbb{C}$ and $c \in V$, then $\{z \in \mathbb{C} : f_c(z) \in V\}$ is a region containing $0$.
2. (Shape of the preimages of a disk) Let $m \ge 0$ be an integer.
   - (i) $\mathbb{C} - D_m$ is a connected subset of $\mathbb{C}$.
   - (ii) If $m = 0$ or $c \in D_{m-1}$, then $D_m$ is a nonempty bounded simply connected region.
3. (**Connected filled Julia sets**) If $c \in \operatorname{Mand}$, then every $D_m$ is a simply connected region and $\mathrm{K}_c$ is a connected subset.
:::

## 직관

$z^2 + c = w$의 해는 $w \ne c$이면 $\pm z_1$ 꼴의 두 점이고, $w = c$이면 $0$ 하나입니다. 그래서 $f_c$로 되돌리는 일은 집합의 복사본을 두 장 만드는 일과 비슷한데, 두 장은 $w = c$ 위에서 $0$이라는 한 점으로 붙어 있습니다. $V$가 $c$를 원소로 가지면 두 장이 $0$에서 이어지므로 역상이 갈라지지 않는다는 것이 (1)입니다.

$\mathrm{K}_c$는 원판 $B(0, \rho)$를 거듭 되돌려 얻는 $D_0, D_1, D_2, \dots$의 교집합입니다. $D_{m-1}$이 $c$를 원소로 갖는 동안에는 다음 $D_m$도 한 덩어리입니다. $c$가 망델브로 집합의 원소라는 것은 $c \in \mathrm{K}_c$와 같은 말이고, 이때 $c$는 모든 $D_m$의 원소이므로 되돌리는 일을 아무리 되풀이해도 끊어지지 않습니다.

한 덩어리인 집합들의 교집합이 언제나 한 덩어리인 것은 아닙니다. 여기서는 콤팩트한 집합들이 차례로 줄어들기 때문에 끊어지지 않고, 이것은 [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (4)입니다.

## 증명

:::idea
$V$의 역상이 두 열린집합 $A$, $B$로 갈라졌다고 한다. $A$의 상과 $B$의 상은 모두 $V$ 전체이다. 그런데 $c$로 옮겨지는 점은 $0$뿐이므로 $0$이 $A$와 $B$에 함께 든다. 원판에서 시작해 이것을 되풀이하면 모든 $D_m$이 연결이고, 폐포들의 교집합이 $\mathrm{K}_c$이다.
:::

:::hint
$A$의 상이 $V$ 전체가 아니라면, 빠진 점 $w$의 두 역상 $z_1$, $-z_1$은 모두 $B$의 점입니다. $w$에 가까운 점의 역상은 어디에 있습니까?
:::

:::proof
$f_c$를 $f$로 쓴다. "채워진 (n)"은 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 번호이고, "연결 (n)"은 [[connected-space|연결공간]]의 번호이다. $f$와 모든 $f^n$은 $\mathbb{C}$ 위의 정칙함수이고 연속이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)와 [[complex-derivative|복소 미분]]의 (3)).

**1의 증명.** $W = \{z \in \mathbb{C} : f(z) \in V\}$로 두자. $f$가 연속이므로 $W$는 열린집합이고, $f(0) = c \in V$이므로 $0 \in W$이다. $W$가 연결이 아니라 하고 분리 $(A, B)$를 잡는다. $W$가 열린집합이므로 $A$와 $B$는 $\mathbb{C}$의 공집합이 아닌 열린집합이다.

*$f(A) = V$이다.* $f(A) \subseteq V$이고, $f$는 상수함수가 아니므로 $f(A)$는 열린집합이다([[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (ii)). $V - f(A)$도 열린집합임을 보인다. $w \in V - f(A)$라 하고 $f(z_1) = w$인 $z_1$을 잡는다([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)). $f(-z_1) = w$이고, $z_1$과 $-z_1$은 $W$의 점이지만 $A$의 점이 아니므로 모두 $B$의 점이다. $B(z_1, \varepsilon) \subseteq B$이고 $B(-z_1, \varepsilon) \subseteq B$인 $\varepsilon > 0$을 잡는다.

$w' \in V$이고 $|w' - w| < \varepsilon^2$이라 하자. $f(z) = w'$이면
$$
\begin{aligned}
|z - z_1|\,|z + z_1| &= |z^2 - z_1^2| \\
&= |w' - w| < \varepsilon^2
\end{aligned}
$$
이므로 $|z - z_1| < \varepsilon$이거나 $|z + z_1| < \varepsilon$이고, $z \in B$이다. 따라서 $w' \notin f(A)$이다. $V$가 열린집합이므로 $V - f(A)$는 열린집합이다.

$V$는 연결이고, $f(A)$와 $V - f(A)$는 서로소인 열린집합이며 합집합이 $V$이다. $f(A) \ne \emptyset$이므로 $V - f(A) = \emptyset$이다. $A$와 $B$를 바꾸면 $f(B) = V$이다.

그러므로 $f(a) = c$인 $a \in A$와 $f(b) = c$인 $b \in B$가 있다. $z^2 + c = c$이면 $z = 0$이므로 $a = 0 = b$이다. 이것은 $A \cap B = \emptyset$에 어긋난다.

**2의 증명.** (i) $F = \mathbb{C} - D_m = \{z \in \mathbb{C} : |f^m(z)| \ge \rho\}$는 닫힌집합이다. $E = \{z \in \mathbb{C} : |z| > \rho\}$는 채워진 (1)에 의해 $F$의 부분집합이다. $E$는 연결이다. 채워진 (6)과 (7)의 (i)에 의해 $\mathbb{C} - C(0, 1)$은 연결이고, $E$는 이것을 $z$에서의 값이 $\rho z$인 연속함수로 옮긴 상이기 때문이다([[continuous-image-of-connected|연결공간의 연속 상]]의 (2)).

$F$가 연결이 아니라 하고 부분공간 $F$의 분리 $(P, Q)$를 잡는다. $P$와 $Q$는 $F$에서 닫힌집합이고(연결 (1)) $F$가 닫힌집합이므로 $\mathbb{C}$의 닫힌집합이다([[subspace-topology|부분공간 위상]]의 (3)의 (iii)). 연결 (4)의 (ii)를 공간 $F$에 쓰면 $E \subseteq P$이거나 $E \subseteq Q$이다. 이름을 바꾸어 $E \subseteq Q$라 하자. 그러면 $P \subseteq C(0, \rho)$이고 $P$는 공집합이 아닌 콤팩트 집합이다.

[[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $P$의 모든 $z$에서 $|f^m(z)| \le |f^m(q)|$인 $q \in P$가 있다. $q \notin Q$이고 $Q$가 닫힌집합이므로 $B(q, \delta) \cap Q = \emptyset$인 $\delta > 0$이 있다. $z \in B(q, \delta)$이면 $z \in P$이거나 $z \in D_m$이다. 뒤의 경우에는 $|f^m(z)| < \rho \le |f^m(q)|$이다. 어느 경우에나 $|f^m(z)| \le |f^m(q)|$이므로 [[maximum-modulus-principle|최대 절댓값 원리]]의 (1)에 의해 $f^m$은 $\mathbb{C}$에서 상수함수이다. 그런데 $f$의 고정점 $z_0$에서는 채워진 (3)의 (ii)와 (2)의 (ii)에 의해 $|f^m(z_0)| < \rho \le |f^m(q)|$이므로 모순이다.

(ii) $\emptyset \ne \mathrm{K}_c \subseteq D_m \subseteq D_0 = B(0, \rho)$이므로 $D_m$은 공집합이 아니고 유계이다. $D_m$이 영역임을 보인다. $D_0$은 열린 공이므로 영역이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)). $m \ge 1$이고 $c \in D_{m-1}$이라 하자. $D_{m-1} \subseteq D_{m-2} \subseteq \dots \subseteq D_0$이므로 $0 \le j \le m - 1$인 모든 $j$에서 $c \in D_j$이다. $D_{j+1} = \{z \in \mathbb{C} : f(z) \in D_j\}$이므로(채워진 (2)의 (i)) (1)을 차례로 $m$번 쓰면 $D_1, \dots, D_m$이 영역이다.

$D_m$은 공집합이 아니고 유계인 영역이며 (i)에 의해 여집합이 연결이다. 그러므로 [[complement-criterion-for-simple-connectedness|여집합으로 하는 단일연결의 판정]]의 (3)에 의해 $D_m$은 단일연결이다.

**3의 증명.** $c \in \operatorname{Mand}$이면 [[mandelbrot-set|망델브로 집합]]의 (1)에 의해 $c \in \mathrm{K}_c$이다. $\mathrm{K}_c$는 모든 $D_m$의 부분집합이므로 $c$는 모든 $D_m$의 원소이고, (2)의 (ii)에 의해 모든 $D_m$은 공집합이 아닌 단일연결 영역이다.

따라서 $\overline{D_m}$은 연결이고([[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (3)), $C(0, \rho)$에 포함되는 닫힌집합이므로 콤팩트이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)). 채워진 (2)의 (i)에 의해 $\overline{D_{m+1}} \subseteq D_m \subseteq \overline{D_m}$이므로 이들은 감소열이고, (2)의 (ii)에 의해 그 교집합은 $\mathrm{K}_c$이다. [[completeness-of-hausdorff-distance|하우스도르프 거리의 완비성]]의 (4)에 의해 $\mathrm{K}_c$는 연결이다.
:::

## 예시와 반례

:::example[$c = 0$과 $c = -2$]
$0$과 $-2$는 모두 $\operatorname{Mand}$의 원소입니다. $c = 0$이면 $D_m$은 반지름이 $\rho$의 $2^m$제곱근인 원판이고, $\mathrm{K}_0 = C(0, 1)$입니다.

$c = -2$이고 $\rho = 3$이면 $D_1$은 $|z - \sqrt2|\,|z + \sqrt2| < 3$인 점의 집합입니다. $0$에서 이 곱은 $2$이므로 $0 \in D_1$이고, (1)이 말하는 대로 두 점 $\pm\sqrt2$ 둘레의 부분이 $0$을 지나 이어져 있습니다. $\mathrm{K}_{-2}$는 $-2$부터 $2$까지의 선분입니다. 두 경우 모두 $\mathrm{K}_c$는 연결입니다.
:::

:::counterexample[$c = 3$이면 역상이 끊어진다]
(3)에서 $c \in \operatorname{Mand}$를 뺄 수 없습니다. $c = 3$, $\rho = 4$라 합시다. $|c| < \rho$이므로 $c \in D_0$이고 $D_1$은 영역입니다. 그런데 $|f_3(3)| = 12$이므로 $c \notin D_1$입니다.

$x$가 실수이면 $f_3(x) = x^2 + 3 \ge 3$이고 $f_3^2(x) \ge 12$이므로, $D_2$는 실수축과 만나지 않습니다. $f_3$의 두 고정점 $\frac{1 \pm \sqrt{11}\,i}{2}$는 $\mathrm{K}_3 \subseteq D_2$의 원소이고 실수축의 위와 아래에 하나씩 있습니다. 따라서 $D_2$도 $\mathrm{K}_3$도 연결이 아닙니다.
:::

:::counterexample[(1)에서 $c \in V$를 뺀 경우]
$c = 0$이고 $V = B(4, 1)$이면 $0 \notin V$입니다. 순허수의 제곱은 $0$ 이하인 실수이므로 $V$의 역상은 허수축과 만나지 않습니다. $2$와 $-2$는 모두 역상의 점이므로 역상은 연결이 아닙니다.

$c \notin V$이면 언제나 끊어지는 것은 아닙니다. $c = 0$이고 $V = \mathbb{C} - \{0\}$이면 역상도 $\mathbb{C} - \{0\}$이고 연결입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $c \in V$를 쓴 곳]
$f(A) = V$를 보이는 데에 $c \in V$를 썼습니까? $c \in V$는 어디에서 쓰였습니까?

---

$f(A) = V$와 $f(B) = V$를 보이는 데에는 쓰지 않았습니다. 마지막에 $f(a) = c$인 $a \in A$와 $f(b) = c$인 $b \in B$를 잡을 때 씁니다. $c \notin V$이면 $V$의 점마다 역상이 $A$에 하나, $B$에 하나 있을 수 있고 모순이 생기지 않습니다. $c = 0$, $V = B(4, 1)$이 그런 경우입니다.
:::

:::check[연결이면 안쪽이 있는가?]
$\mathrm{K}_c$가 연결이고 두 점 이상을 가지면 $\mathrm{K}_c$의 내부는 공집합이 아닙니까?

---

그렇지 않습니다. $\mathrm{K}_{-2}$는 선분이므로 연결이지만, 선분의 어느 점에서도 아무리 작은 원판을 그려도 실수가 아닌 점이 들어 있습니다. 그래서 내부는 공집합입니다.
:::
