---
title: 망델브로 집합 밖의 줄리아 집합
title_en: Julia Sets Outside the Mandelbrot Set
aliases: [완전 비연결인 줄리아 집합, 이동 사상과 켤레인 줄리아 집합, 줄리아 집합의 이분법, totally disconnected Julia set, Cantor Julia set, shift on the Julia set]
kind: theorem
field: dynamical-systems
msc: ["37F10", "37B10", "37F46"]
level: undergrad
summary: "c 가 망델브로 집합에 들지 않으면 z²+c 의 줄리아 집합이 두 글자의 무한 열의 공간과 위상동형이고, z²+c 가 이동 사상과 켤레임을 증명한다. 리만 사상과 유사쌍곡거리로 두 역가지를 축소 사상으로 만든다. 채워진 줄리아 집합이 연결인 것이 c 가 망델브로 집합의 원소인 것과 같음을 얻고, 밀어내지 않는 주기 궤도가 있으면 c 가 망델브로 집합의 원소임을 얻는다."
requires: [filled-julia-set, julia-set, mandelbrot-set, complex-number, modulus-of-complex-number, complex-plane-as-metric-space, complex-derivative, cauchy-theorem-for-simply-connected-regions, iterated-function-system, attractor-of-an-iterated-function-system, strongly-separated-attractors, space-of-infinite-sequences-of-letters, shift-map, topological-conjugacy, totally-disconnected-space, cluster-point-in-a-space, devaney-chaos, connected-filled-julia-sets, biholomorphic-function, schwarz-pick-theorem, holomorphic-logarithm-and-roots, riemann-mapping-theorem, continuous-image-of-compact, compact-subsets-of-complex-plane, compact-metric-space-is-complete, zero-derivative-on-a-region, complex-derivative-rules, preimages-are-dense-in-the-julia-set]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "§17, 17.3 Theorem 과 그 증명의 뒷부분 (PDF pp.87–88, 절 안의 쪽 17-2, 17-3)"
    checked: original
    note: "출처는 다항함수의 임계점 가운데 채워진 줄리아 집합에 들지 않는 것이 있으면 줄리아 집합과 채워진 줄리아 집합의 연결 성분이 비가산 개임을 보인다. z²+c 의 임계점은 0 하나이므로 이 항목의 가정은 그 특별한 경우이다. 이 항목은 연결 성분의 개수보다 자세히, 두 글자의 무한 열의 공간과의 위상동형과 이동 사상과의 켤레를 증명한다. 증명은 출처를 따르지 않고 이 사이트의 도구로 썼다. (6)의 (i)은 이 정리의 두 경우를 z²+c 에 쓴 것과 같은 결론이다."
  - ref: milnor-one-complex-variable
    loc: "§3, Problem 3-5 (PDF p.21, 절 안의 쪽 3-6)"
    checked: original
    note: "z²−6 의 줄리아 집합이 [−3, −√3] 과 [√3, 3] 의 합집합에 들고, 그 점이 궤도의 부호의 열로 정해진다는 것을 보이라는 문제이다. 예시 '$c = -6$의 줄리아 집합'은 이것과 같은 대상이다."
  - ref: milnor-one-complex-variable
    loc: "§10, 10.2 Lemma, 10.3 Lemma (PDF p.58, 절 안의 쪽 10-1)"
    checked: original
    note: "출처는 끌어당기는 주기 궤도와 parabolic 인 주기 궤도의 immediate basin 이 임계점을 적어도 하나 갖는다는 것을 보인다. z²+c 에서는 그 임계점이 0 이므로, 이런 궤도가 있으면 0 의 궤도가 유계이다. (6)의 (ii)는 곱셈인자의 절댓값이 1 이하인 궤도 전체에 대한 말이고, 증명은 (5)의 (iv)에서 바로 얻는다."
  - ref: fornaess-complex-dynamics
    loc: "1장, Theorem 1.7 (p.5)"
    checked: original
    note: "출처는 끌어당기는 고정점의 immediate basin 에 임계점이 있다는 것을 보인다. (6)의 (ii)에서 끌어당기는 고정점이 있는 경우가 여기에서 나온다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 줄리아 집합 $\mathrm{J}_c$와 주기 궤도의 곱셈인자, 밀어내는 주기 궤도는 [[julia-set|줄리아 집합]], 망델브로 집합 $\operatorname{Mand}$는 [[mandelbrot-set|망델브로 집합]]의 것이다. 복소수는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]], 정칙함수는 [[complex-derivative|복소 미분]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 축소사상계는 [[iterated-function-system|축소사상계와 허친슨 연산자]], 끌개는 [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]], 강한 분리 조건은 [[strongly-separated-attractors|강한 분리와 열의 공간]]의 것이다. $\{1, 2\}^{\mathbb{N}}$은 [[space-of-infinite-sequences-of-letters|유한 개 글자의 무한 열의 공간]], $\operatorname{shift}$는 [[shift-map|이동 사상]]의 것이다. "보통 거리"는 $\mathbb{C}$의 거리의 부분공간 거리이다.

(1)–(5)에서 $c$는 $c \notin \operatorname{Mand}$인 복소수이다. $\rho$는 $2 < \rho$이고 $|c| < \rho$인 실수이며, $0$ 이상인 정수 $m$에 대하여 $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$이다.

1. (가르는 번호) $c \in D_{m-1}$이고 $c \notin D_m$인 자연수 $m$이 정확히 하나 있다. 이 $m$에 대하여 $U = D_m$은 $\mathrm{K}_c$를 포함하는 유계인 단일연결 영역이다.
2. (두 역가지) (1)의 $U$에 대하여, 정칙함수 $g : U \to \mathbb{C}$가 있어 $U$의 모든 $w$에서 $g(w)^2 = w - c$이다. 이런 $g$에 대하여 다음이 성립한다.
   - (i) $U$의 모든 $w$에서 $f_c(g(w)) = f_c(-g(w)) = w$이다. $g$와 $-g$는 단사이고 $g(U) \cap (-g)(U) = \emptyset$이다.
   - (ii) $g(U) \cup (-g)(U) = D_{m+1}$이고 $\overline{D_{m+1}} \subseteq U$이다.
   - (iii) $\mathrm{K}_c = g(\mathrm{K}_c) \cup (-g)(\mathrm{K}_c)$이다.
3. (축소사상계) (2)의 $g$에 대하여, $\mathrm{K}_c$ 위의 거리 $d_*$와 $0 < q < 1$인 실수 $q$가 있어 다음이 성립한다.
   - (i) $d_*$의 거리위상은 보통 거리의 거리위상과 같고, $(\mathrm{K}_c, d_*)$는 공집합이 아닌 콤팩트 거리공간이다. 따라서 완비이다.
   - (ii) $g$와 $-g$를 $\mathrm{K}_c$로 제한한 것은 $(\mathrm{K}_c, d_*)$에서 자신으로 가는 축소 상수 $q$의 축소 사상이다.
   - (iii) 이 둘로 된 축소사상계는 강한 분리 조건을 만족하고, 그 끌개는 $\mathrm{K}_c$ 전체이다.
4. (**이동 사상과 켤레**) $\mathrm{K}_c$에 보통 거리를 주자. 위상동형사상 $A : \{1, 2\}^{\mathbb{N}} \to \mathrm{K}_c$가 있어 모든 $s \in \{1, 2\}^{\mathbb{N}}$에서
   $$
   A(\operatorname{shift}(s)) = f_c(A(s))
   $$
   이다. 곧 $A$는 $\operatorname{shift}$를 $f_c|_{\mathrm{K}_c}$로 옮기는 [[topological-conjugacy|위상 켤레]]이다.
5. (모양과 주기점)
   - (i) $\mathrm{K}_c = \mathrm{J}_c$이고, 이 집합은 [[totally-disconnected-space|완전 비연결]]이며 비가산이고 [[cluster-point-in-a-space|고립점]]이 없다.
   - (ii) $f_c|_{\mathrm{J}_c}$는 보통 거리에서 [[devaney-chaos|데바니의 뜻으로 혼돈]]이다.
   - (iii) 모든 자연수 $n$에 대하여 $f_c^n(z) = z$인 복소수 $z$는 정확히 $2^n$개이다.
   - (iv) $f_c$의 모든 주기 궤도는 밀어낸다.
6. (**망델브로 집합의 원소인지 판정하기**) $c$가 아무 복소수라 하자.
   - (i) $c \in \operatorname{Mand}$인 것은 정확히 $\mathrm{K}_c$가 $\mathbb{C}$의 연결 부분집합일 때이다.
   - (ii) $f_c$의 주기 궤도 가운데 곱셈인자의 절댓값이 $1$ 이하인 것이 있으면 $c \in \operatorname{Mand}$이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$; the Julia set $\mathrm{J}_c$, multipliers of periodic orbits and repelling periodic orbits are those of the entry on the Julia set; the Mandelbrot set $\operatorname{Mand}$ is that of the entry on the Mandelbrot set. Complex numbers, moduli, the metric and topology of $\mathbb{C}$, holomorphic functions and simply connected regions are those of the entries of those names. Iterated function systems, attractors, and the strong separation condition are those of the entries on iterated function systems and the Hutchinson operator, on existence and uniqueness of the attractor, and on strongly separated attractors. The space $\{1, 2\}^{\mathbb{N}}$ is that of the entry on the space of infinite sequences of letters, and $\operatorname{shift}$ is the shift map. The "usual metric" is the subspace metric of the metric of $\mathbb{C}$.

In (1)–(5), $c$ is a complex number with $c \notin \operatorname{Mand}$. Let $\rho$ be a real number with $2 < \rho$ and $|c| < \rho$, and for an integer $m \ge 0$ let $D_m = \{z \in \mathbb{C} : |f_c^m(z)| < \rho\}$.

1. (The separating index) There is exactly one natural number $m$ with $c \in D_{m-1}$ and $c \notin D_m$. For this $m$, $U = D_m$ is a bounded simply connected region containing $\mathrm{K}_c$.
2. (Two inverse branches) For the $U$ of (1), there is a holomorphic function $g : U \to \mathbb{C}$ with $g(w)^2 = w - c$ for every $w$ in $U$. For such a $g$ the following hold.
   - (i) $f_c(g(w)) = f_c(-g(w)) = w$ for every $w$ in $U$. The functions $g$ and $-g$ are injective, and $g(U) \cap (-g)(U) = \emptyset$.
   - (ii) $g(U) \cup (-g)(U) = D_{m+1}$ and $\overline{D_{m+1}} \subseteq U$.
   - (iii) $\mathrm{K}_c = g(\mathrm{K}_c) \cup (-g)(\mathrm{K}_c)$.
3. (An iterated function system) For the $g$ of (2), there are a metric $d_*$ on $\mathrm{K}_c$ and a real number $q$ with $0 < q < 1$ such that the following hold.
   - (i) The metric topology of $d_*$ equals that of the usual metric, and $(\mathrm{K}_c, d_*)$ is a nonempty compact metric space. Hence it is complete.
   - (ii) The restrictions of $g$ and $-g$ to $\mathrm{K}_c$ are contractions of $(\mathrm{K}_c, d_*)$ into itself with contraction constant $q$.
   - (iii) The iterated function system consisting of these two satisfies the strong separation condition, and its attractor is all of $\mathrm{K}_c$.
4. (**Conjugacy with the shift**) Give $\mathrm{K}_c$ the usual metric. There is a homeomorphism $A : \{1, 2\}^{\mathbb{N}} \to \mathrm{K}_c$ such that
   $$
   A(\operatorname{shift}(s)) = f_c(A(s))
   $$
   for every $s \in \{1, 2\}^{\mathbb{N}}$. That is, $A$ is a topological conjugacy from $\operatorname{shift}$ to $f_c|_{\mathrm{K}_c}$.
5. (Shape and periodic points)
   - (i) $\mathrm{K}_c = \mathrm{J}_c$, and this set is totally disconnected, uncountable, and has no isolated points.
   - (ii) $f_c|_{\mathrm{J}_c}$ is chaotic in the sense of Devaney for the usual metric.
   - (iii) For every natural number $n$, there are exactly $2^n$ complex numbers $z$ with $f_c^n(z) = z$.
   - (iv) Every periodic orbit of $f_c$ is repelling.
6. (**Deciding membership in the Mandelbrot set**) Let $c$ be any complex number.
   - (i) $c \in \operatorname{Mand}$ exactly when $\mathrm{K}_c$ is a connected subset of $\mathbb{C}$.
   - (ii) If some periodic orbit of $f_c$ has a multiplier of absolute value at most $1$, then $c \in \operatorname{Mand}$.
:::

## 직관

$c$가 망델브로 집합의 원소가 아니면 원판 $B(0, \rho)$를 거듭 되돌리다가 어느 순간 $c$를 놓칩니다. 그때의 집합이 $U = D_m$입니다. $U$에는 $c$가 없으므로 $U$에서는 $w - c$의 제곱근을 정칙함수로 고를 수 있고, 다음 집합 $D_{m+1}$은 $g(U)$와 $-g(U)$라는 떨어진 두 조각으로 갈라집니다. 되돌릴 때마다 조각이 다시 둘로 갈라지므로, 점 하나는 어느 조각에 드는지를 차례로 적은 두 글자의 열로 정해집니다.

이것을 증명으로 만들려면 조각들이 한 점으로 줄어들어야 합니다. 보통 거리로 재면 $g$가 거리를 늘리는 곳이 있을 수 있습니다. $w$가 $c$에 가까우면 $|g'(w)| = \frac{1}{2|w - c|^{1/2}}$이 크기 때문입니다. 그래서 거리를 바꿉니다. [[riemann-mapping-theorem|리만 사상 정리]]로 $U$를 단위 원판으로 옮기고 [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 유사쌍곡거리로 재면, 원판을 더 작은 원판 안으로 옮기는 정칙함수는 모두 일정한 비율로 거리를 줄입니다.

그러면 $\mathrm{K}_c$는 두 사상 $g$, $-g$의 끌개이고, [[strongly-separated-attractors|강한 분리와 열의 공간]]의 정리가 그대로 쓰입니다. 두 사상을 되돌리는 사상이 바로 $f_c$이므로, 주소의 첫 글자를 지우는 이동 사상이 $f_c$에 대응합니다.

(6)의 (i)은 [[connected-filled-julia-sets|망델브로 집합과 채워진 줄리아 집합의 연결]]과 합쳐 얻는 이분법입니다. $\mathrm{K}_c$는 연결이거나 완전 비연결이고, 그 중간은 없습니다.

## 증명

:::idea
$c$를 처음으로 놓치는 $U = D_m$은 $c$를 원소로 갖지 않는 단일연결 영역이므로 $w - c$의 정칙 제곱근 $\pm g$가 있다. 리만 사상으로 $U$를 단위 원판으로 옮기면 $\pm g$의 상은 더 작은 원판에 들고, 슈바르츠–픽 부등식에서 두 사상이 유사쌍곡거리의 축소 사상임을 얻는다. $\mathrm{K}_c$는 강한 분리 조건을 만족하는 축소사상계의 끌개이다.
:::

:::hint
$k : \mathbb{D} \to \mathbb{D}$가 정칙함수이고 $0 < r < 1$이라 합시다. $rk$가 유사쌍곡거리를 일정한 비율로 줄인다는 것을 보이려면 $|1 - \zeta|$와 $|1 - r^2\zeta|$를 견주어야 합니다. $2(1 - r^2\zeta) = (1 + r^2)(1 - \zeta) + (1 - r^2)(1 + \zeta)$를 써 보세요.
:::

:::hint
(5)의 (iv)에서는 주기 궤도를 거꾸로 따라가는 역가지의 합성 $H$를 생각합니다. $H$의 고정점에서의 미분계수와 곱셈인자의 곱은 얼마입니까?
:::

:::proof
$f_c$를 $f$로 쓴다. "채워진 (n)", "연결 줄리아 (n)", "강한 분리 (n)"은 차례로 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], [[connected-filled-julia-sets|망델브로 집합과 채워진 줄리아 집합의 연결]], [[strongly-separated-attractors|강한 분리와 열의 공간]]의 번호이다. $\mathbb{D}$는 [[biholomorphic-function|단위 원판]]이고 $\rho_{\mathbb{D}}$는 [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 유사쌍곡거리이다. 수 $\rho$와는 다른 것이다.

**1의 증명.** $c \notin \operatorname{Mand}$이므로 $c \notin \mathrm{K}_c$이다([[mandelbrot-set|망델브로 집합]]의 (1)). $\mathrm{K}_c$는 모든 $D_m$의 교집합이므로(채워진 (2)의 (ii)) $c \notin D_m$인 $m$이 있다. 그 가운데 가장 작은 것을 $m$이라 하자. $|c| < \rho$이므로 $c \in D_0$이고 $m \ge 1$이며 $c \in D_{m-1}$이다. $D_m$들은 감소하므로(채워진 (2)의 (i)) $j < m$이면 $c \in D_j$이고 $j \ge m$이면 $c \notin D_j$이다. 따라서 조건을 만족하는 $m$은 하나뿐이다.

$c \in D_{m-1}$이므로 연결 줄리아 (2)의 (ii)에 의해 $U$는 공집합이 아니고 유계인 단일연결 영역이다. $\mathrm{K}_c \subseteq U$이다.

**2의 증명.** $c \notin U$이므로 $w$에서의 값이 $w - c$인 함수는 $U$에서 값이 $0$이 되지 않는 정칙함수이다. $U$가 단일연결 영역이므로 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 $g$가 있다.

(i) $f(\pm g(w)) = g(w)^2 + c = w$이다. 그러므로 $g(w) = g(w')$이면 $w = w'$이고 $-g$도 그렇다. $g(w) = -g(w')$이면 $f$를 적용해 $w = w'$이고, $2g(w) = 0$에서 $w - c = 0$이다. 이것은 $c \notin U$에 어긋난다.

(ii) $w \in U$이면 $f(\pm g(w)) = w \in D_m$이므로 $\pm g(w) \in D_{m+1}$이다. 거꾸로 $z \in D_{m+1}$이면 $w = f(z) \in D_m = U$이고 $z^2 = w - c = g(w)^2$이므로 $z = g(w)$이거나 $z = -g(w)$이다. 포함 관계 $\overline{D_{m+1}} \subseteq D_m$은 채워진 (2)의 (i)이다.

(iii) $w \in \mathrm{K}_c$이면 $f(\pm g(w)) = w \in \mathrm{K}_c$이므로 채워진 (3)의 (i)에 의해 $\pm g(w) \in \mathrm{K}_c$이다. 거꾸로 $z \in \mathrm{K}_c$이면 $w = f(z) \in \mathrm{K}_c \subseteq U$이고 (ii)에서와 같이 $z = \pm g(w)$이다.

**3의 증명.** (가) *원판으로 옮기기.* $U$는 공집합이 아니고, 유계이므로 $\mathbb{C}$ 전체가 아니다. $U$의 점 $p$ 하나를 잡고 $p$에서의 리만 사상을 $h : U \to \mathbb{D}$라 하자([[riemann-mapping-theorem|리만 사상 정리]]의 (1)). $h$는 쌍정칙 함수이고, $h^{-1}$도 그렇다([[biholomorphic-function|쌍정칙 함수]]의 (1)).

$\overline{D_{m+1}}$은 유계인 닫힌집합이므로 콤팩트이고 $U$의 부분집합이다. 연속함수의 상 $h(\overline{D_{m+1}})$은 $\mathbb{D}$의 부분집합인 콤팩트 집합이므로, 그 위에서 절댓값의 최댓값 $M$이 있고 $M < 1$이다([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)과 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (i)). $r = \frac{1 + M}{2}$로 두면 $M < r < 1$이고 $0 < r$이다.

$\varepsilon$이 $1$이나 $-1$일 때 $G_\varepsilon = h \circ (\varepsilon g) \circ h^{-1}$로 두면 $G_\varepsilon : \mathbb{D} \to \mathbb{D}$는 정칙함수이고, (2)의 (ii)에 의해 그 값은 모두 $h(D_{m+1})$에 들므로 $|G_\varepsilon| \le M < r$이다.

(나) *거리를 줄이는 비율.* $q = \dfrac{2r}{1 + r^2}$로 두자. $(1 - r)^2 > 0$이므로 $0 < q < 1$이다. $\mathbb{D}$의 모든 $z$, $w$에서
$$
\begin{aligned}
&\rho_{\mathbb{D}}(G_\varepsilon(z), G_\varepsilon(w)) \\
&\quad \le q\,\rho_{\mathbb{D}}(z, w)
\end{aligned}
$$
임을 보인다. $|\zeta| < 1$인 복소수 $\zeta$에 대하여
$$
\begin{aligned}
2(1 - r^2\zeta) = {}&(1 + r^2)(1 - \zeta) \\
&+ (1 - r^2)(1 + \zeta)
\end{aligned}
$$
이고, $(1 - \zeta)\,\overline{(1 + \zeta)}$의 실수부는 $1 - |\zeta|^2 > 0$이다. 복소수 $a$, $b$에 대하여 $|a + b|^2 = |a|^2 + |b|^2 + 2\operatorname{Re}(a\overline{b})$이므로
$$
\begin{aligned}
&4\,|1 - r^2\zeta|^2 \\
&\quad \ge (1 + r^2)^2\,|1 - \zeta|^2
\end{aligned}
$$
이다. 곧 $\dfrac{r\,|1 - \zeta|}{|1 - r^2\zeta|} \le q$이다.

$k = G_\varepsilon / r$은 $\mathbb{D}$에서 $\mathbb{D}$로의 정칙함수이다. $a = k(z)$, $b = k(w)$, $\zeta = \overline{b}a$로 두면 $|\zeta| < 1$이고
$$
\begin{aligned}
&\rho_{\mathbb{D}}(ra, rb) = \frac{r\,|a - b|}{|1 - r^2\zeta|} \\
&\quad = \frac{r\,|1 - \zeta|}{|1 - r^2\zeta|}\,\rho_{\mathbb{D}}(a, b) \\
&\quad \le q\,\rho_{\mathbb{D}}(a, b)
\end{aligned}
$$
이다. [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (1)에 의해 $\rho_{\mathbb{D}}(a, b) \le \rho_{\mathbb{D}}(z, w)$이므로 원하는 부등식을 얻는다.

(다) *거리 $d_*$.* $z, w \in \mathrm{K}_c$에 대하여 $d_*(z, w) = \rho_{\mathbb{D}}(h(z), h(w))$로 정한다. $\rho_{\mathbb{D}}$는 거리이고([[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (4)의 (iv)) $h$는 단사이므로 $d_*$는 $\mathrm{K}_c$ 위의 거리이다.

$\mathrm{K}_c$는 공집합이 아니고 보통 거리로 콤팩트이며 $U$의 부분집합이다. (가)에서와 같이 $\mathrm{K}_c$ 위의 $|h|$의 최댓값 $M'$은 $1$보다 작다. $z, w \in \mathrm{K}_c$이면 $|1 - \overline{h(w)}\,h(z)| \ge 1 - M'^2 > 0$이므로
$$
d_*(z, w) \le \frac{|h(z) - h(w)|}{1 - M'^2}
$$
이다. $h$가 연속이므로 보통 거리를 준 $\mathrm{K}_c$에서 $(\mathrm{K}_c, d_*)$로 가는 항등함수는 연속이다. 앞의 공간은 콤팩트이고 뒤의 공간은 거리공간이라 하우스도르프 공간이므로, 이 항등함수는 위상동형사상이다([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (i)). 따라서 두 거리위상은 같고, $(\mathrm{K}_c, d_*)$도 콤팩트이다. [[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (1)에 의해 완비이다. 이것이 (i)이다.

(라) *(ii)와 (iii).* (2)의 (iii)에 의해 $\varepsilon g$는 $\mathrm{K}_c$를 $\mathrm{K}_c$ 안으로 옮긴다. $z, w \in \mathrm{K}_c$이면 $h(\varepsilon g(z)) = G_\varepsilon(h(z))$이므로 (나)에 의해 $d_*(\varepsilon g(z), \varepsilon g(w)) \le q\,d_*(z, w)$이다. 이것이 (ii)이다.

$f_1$, $f_2$를 $g$와 $-g$의 $\mathrm{K}_c$로의 제한이라 하면, $(f_1, f_2)$는 축소 상수 $q$, $q$와 함께 공집합이 아닌 완비 거리공간 $(\mathrm{K}_c, d_*)$ 위의 축소사상계이다. $\mathrm{K}_c$는 자신의 공집합이 아닌 콤팩트 부분집합이고 (2)의 (iii)에 의해 $f_1(\mathrm{K}_c) \cup f_2(\mathrm{K}_c) = \mathrm{K}_c$이므로, [[attractor-of-an-iterated-function-system|끌개의 존재와 유일성]]의 (1)에 의해 끌개는 $\mathrm{K}_c$이다. (2)의 (i)에 의해 $f_1(\mathrm{K}_c) \cap f_2(\mathrm{K}_c) = \emptyset$이므로 강한 분리 조건이 성립한다.

**4의 증명.** $f_1$과 $f_2$는 단사이므로 강한 분리 정리의 가정이 모두 성립한다. $A$를 이 축소사상계의 주소 사상이라 하자. 강한 분리 (1)의 (i)에 의해 $A : \{1, 2\}^{\mathbb{N}} \to \mathrm{K}_c$는 $d_*$에 대한 위상동형사상이고, (3)의 (i)에 의해 보통 거리에 대해서도 그렇다. 강한 분리 (3)의 사상 $T$는 $p \in f_i(\mathrm{K}_c)$에 $f_i(x) = p$인 $x$를 대응시킨다. 그 $x$는 (2)의 (i)에 의해 $f(p)$이므로 $T = f|_{\mathrm{K}_c}$이다. 같은 (3)에 의해 $A$는 $\operatorname{shift}$를 $f|_{\mathrm{K}_c}$로 옮기는 위상 켤레이다.

**5의 증명.** (i) 강한 분리 (2)를 글자가 두 개인 경우에 쓰면 $(\mathrm{K}_c, d_*)$는 완전 비연결이고 비가산이며 고립점이 없다. (3)의 (i)에 의해 보통 거리에서도 그렇다. $\operatorname{Int}\mathrm{K}_c \ne \emptyset$이라 하자. 그러면 $\mathrm{K}_c$의 부분집합인 열린 공이 있고, 열린 공은 연결이며([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) 서로 다른 두 점을 갖는다. 이것은 완전 비연결에 어긋난다([[totally-disconnected-space|완전 비연결 공간]]의 (1)). 따라서 [[julia-set|줄리아 집합]]의 (1)에 의해 $\mathrm{K}_c = \operatorname{Int}\mathrm{K}_c \cup \mathrm{J}_c = \mathrm{J}_c$이다.

(ii) 강한 분리 (3)에 의해 $f|_{\mathrm{K}_c}$는 $d_*$에 대하여 혼돈이다. $\mathrm{K}_c$의 항등함수는 (3)의 (i)에 의해 두 거리 사이의 위상동형사상이고 $f|_{\mathrm{K}_c}$를 $f|_{\mathrm{K}_c}$로 옮기는 위상 켤레이므로, [[devaney-chaos|데바니의 혼돈]]의 (2)에 의해 보통 거리에서도 혼돈이다.

(iii) $f^n(z) = z$이면 $z$는 $f$의 주기점이므로 $z \in \mathrm{K}_c$이다(채워진 (3)의 (ii)). [[topological-conjugacy|위상 켤레]]의 (1)에 의해 $A \circ \operatorname{shift}^n = f^n \circ A$이고 $A$는 전단사이므로, 이런 $z$의 개수는 $\operatorname{shift}^n(s) = s$인 $s$의 개수와 같다. 그 수는 $2^n$이다([[shift-map|이동 사상]]의 (4)).

(iv) $O$가 주기 $n$인 주기 궤도이고 $p \in O$라 하자. $0 \le j \le n$에 대하여 $p_j = f^j(p)$로 두면 $p_0 = p_n = p$이고 모든 $p_j$는 $\mathrm{K}_c \subseteq U$의 점이다. (2)의 (ii)의 증명에서와 같이 $0 \le j < n$이면 $p_j = \varepsilon_j\,g(p_{j+1})$인 $\varepsilon_j \in \{1, -1\}$이 있다. (2)의 (ii)에 의해 $\varepsilon_j g$는 $U$를 $U$ 안으로 옮기므로
$$
\begin{aligned}
H = {}&(\varepsilon_0 g) \circ (\varepsilon_1 g) \circ \cdots \\
&\circ (\varepsilon_{n-1} g) : U \to U
\end{aligned}
$$
가 있고, $H$는 정칙함수이며 $H(p) = p$이다. $U$의 모든 $w$에서 $f^n(H(w)) = w$이므로 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (5))에 의해 $(f^n)'(p)\,H'(p) = 1$이다.

$a = h(p)$이고 $G = h \circ H \circ h^{-1} : \mathbb{D} \to \mathbb{D}$라 하자. $G(a) = a$이고, $(h^{-1})'(a) = 1/h'(p)$이므로 연쇄법칙에 의해 $G'(a) = H'(p)$이다. $G$는 $G_{\varepsilon_0}, \dots, G_{\varepsilon_{n-1}}$의 합성이므로 (나)를 $n$번 써서, $\mathbb{D}$의 모든 $z$에서 $\rho_{\mathbb{D}}(G(z), a) \le q^n \rho_{\mathbb{D}}(z, a)$이다. $z \ne a$이면
$$
\begin{aligned}
&\frac{|G(z) - G(a)|}{|z - a|} \\
&\quad \le q^n\,\frac{|1 - \overline{a}\,G(z)|}{|1 - \overline{a}z|}
\end{aligned}
$$
이고, $z$가 $a$로 갈 때 오른쪽은 $q^n$으로 수렴한다. 따라서 $|H'(p)| = |G'(a)| \le q^n < 1$이고 $|(f^n)'(p)| = 1/|H'(p)| > 1$이다.

**6의 증명.** (i) $c \in \operatorname{Mand}$이면 연결 줄리아 (3)에 의해 $\mathrm{K}_c$는 연결이다. $c \notin \operatorname{Mand}$이면 (5)의 (i)에 의해 $\mathrm{K}_c$는 완전 비연결이고 서로 다른 두 점을 가지므로 연결이 아니다([[totally-disconnected-space|완전 비연결 공간]]의 (6)). (ii)는 (5)의 (iv)의 대우이다.
:::

## 예시와 반례

:::example[$c = -6$의 줄리아 집합]
$-6 \notin \operatorname{Mand}$입니다. $3^2 - 6 = 3$이므로 $3$은 고정점이고, 곱셈인자가 $6$이므로 $3 \in \mathrm{J}_{-6}$입니다. $w$가 $-3$ 이상 $3$ 이하인 실수이면 $f_{-6}(z) = w$인 $z = \pm\sqrt{w + 6}$은 절댓값이 $\sqrt3$ 이상 $3$ 이하인 실수입니다. 그래서 $3$을 되풀이해 되돌려 얻는 점은 모두 두 구간 $[-3, -\sqrt3]$과 $[\sqrt3, 3]$의 합집합에 있고, [[preimages-are-dense-in-the-julia-set|줄리아 집합에서 역상의 조밀성]]의 (2)에 의해 $\mathrm{J}_{-6}$ 전체가 이 합집합의 부분집합입니다.

두 역가지는 $\sqrt{w + 6}$과 $-\sqrt{w + 6}$이고, 점의 주소는 궤도의 부호를 차례로 적은 것입니다. $3$의 부호는 늘 양이고, 다른 고정점 $-2$의 부호는 늘 음입니다. 주기 $2$인 두 점 $\frac{-1 \pm \sqrt{21}}{2}$은 부호가 번갈아 나옵니다. $f_{-6}^2(z) = z$인 점은 이 넷이고 $2^2$개입니다.
:::

:::example[$c = 1$에서 가르는 번호]
$\rho = 3$으로 잡습니다. $1 \in D_0$이고, $f_1(1) = 2$이므로 $1 \in D_1$이며, $f_1^2(1) = 5$이므로 $1 \notin D_2$입니다. 그래서 (1)의 $m$은 $2$입니다. $D_1$과 $D_2$는 한 덩어리이고 $D_3$은 두 조각으로 갈라집니다. $\mathrm{J}_1$은 완전 비연결입니다.
:::

:::counterexample[(6)의 (ii)의 거꾸로]
망델브로 집합의 원소라고 해서 곱셈인자의 절댓값이 $1$ 이하인 주기 궤도가 있는 것은 아닙니다. $c = -2$이면 $\mathrm{K}_{-2}$는 $-2$부터 $2$까지의 선분입니다. 그 점은 $|w| = 1$인 $w$로 $w + w^{-1}$ 꼴로 쓸 수 있고 $f_{-2}^n(w + w^{-1}) = w^{2^n} + w^{-2^n}$입니다.

주기 $n$인 점이 $2$도 $-2$도 아니면 $w \ne \pm1$이고 $w^{2^n}$은 $w$나 $w^{-1}$입니다. 앞의 식을 $w$로 미분해 절댓값을 견주면 곱셈인자의 절댓값은 $2^n$입니다. $2$는 고정점이고 곱셈인자가 $4$이며, $-2$는 $2$로 옮겨지므로 주기점이 아닙니다. 따라서 $f_{-2}$의 주기 궤도는 모두 밀어냅니다.
:::

:::counterexample[망델브로 집합의 원소에서 (5)의 (i)]
$c = -2$에서는 $\mathrm{K}_c = \mathrm{J}_c$이지만 이 집합은 선분이고 완전 비연결이 아닙니다. 채워진 줄리아 집합과 줄리아 집합이 같다는 것만으로는 $c \notin \operatorname{Mand}$를 알 수 없습니다.
:::

## 확인 질문

:::check[왜 $D_{m-1}$이 아니라 $D_m$에서 제곱근을 잡는가?]
(1)의 $m$에 대하여 $D_{m-1}$ 위에서는 $g(w)^2 = w - c$인 정칙함수 $g$를 잡을 수 없습니다. 까닭을 말해 보세요.

---

$c \in D_{m-1}$이므로 $g(c)^2 = 0$에서 $g(c) = 0$이어야 합니다. 곱의 미분법으로 $2g(c)g'(c)$는 $w - c$의 미분계수 $1$과 같아야 하는데, 왼쪽은 $0$입니다. $c$를 놓친 뒤인 $D_m$에서는 이런 일이 없습니다.
:::

:::check[가까운 두 $c$의 채워진 줄리아 집합]
$\frac14$과 $0.26$은 가까운 두 수입니다. $\mathrm{K}_{1/4}$과 $\mathrm{K}_{0.26}$은 연결입니까?

---

$\frac14 \in \operatorname{Mand}$이므로 $\mathrm{K}_{1/4}$은 연결입니다. $0.26 > \frac14$인 실수이므로 [[mandelbrot-set|망델브로 집합]]의 (4)에 의해 $0.26 \notin \operatorname{Mand}$이고, $\mathrm{K}_{0.26}$은 완전 비연결입니다. $c$를 $0.01$만 바꾸어도 집합의 모양이 연결에서 완전 비연결로 바뀝니다.
:::
