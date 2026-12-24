---
title: 쌍곡 볼록집합
title_en: Hyperbolically Convex Sets
aliases: [쌍곡 볼록, 쌍곡 볼록 껍질, hyperbolically convex set, geodesically convex set in the hyperbolic plane, hyperbolic convex hull]
kind: theorem
field: geometry
msc: ["51M10", "52A55"]
level: undergrad
summary: "두 점과 함께 그 쌍곡 선분을 품는 집합을 쌍곡 볼록집합으로 정의하고, 이것이 클라인 모형에서 보통의 볼록집합이 되는 것과 같음을 보인다. 쌍곡 직선과 반평면, 쌍곡 원판이 쌍곡 볼록임을 확인하고, 볼록 껍질을 정의해 유한한 집합의 것이 콤팩트임을 증명한다. 내부가 있는 닫힌 쌍곡 볼록집합은 그 내부의 폐포이다."
requires: [real-number-arithmetic, order-properties-of-reals, family-of-sets, real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, convex-hull-of-a-set, convex-hull-of-compact-set, compact-space, continuous-image-of-compact, connected-space, continuous-image-of-connected, interior-and-closure, homeomorphism, hyperbolic-tangent-and-inverses, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, sides-of-a-hyperbolic-line, klein-model]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.2.1 Polyhedra, p.78"
    checked: original
    note: "출처는 두 점을 잇는 선분을 품는 집합을 convex 라 하고, 볼록 껍질을 그 집합을 품는 볼록집합 전체의 교집합으로 정의한다. 이 항목의 정의와 같다. Exercise 3.2.4 는 초평면에 들지 않는 유한 개의 점의 볼록 껍질이 콤팩트한 다면체라는 연습문제이고, (4)의 (iii)이 그 콤팩트성이다. 출처의 볼록은 이상점을 끝으로 하는 선분도 함께 다룬다."
  - ref: petrunin-euclidean-plane
    loc: "17 Projective model, B The projective model, Lines, p.141–142"
    checked: original
    note: "출처는 사영 모형에서 h-line 이 현이라는 것으로 직선과 점에 관한 유클리드 평면의 사실을 옮길 수 있다고 설명하고, 파푸스 정리를 예로 든다. (1)은 같은 생각을 볼록집합에 쓴 것이다."
  - ref: martelli-coxeter-polyhedra
    loc: "1.5. Compact and non-compact polyhedra, p.4; 1.6. Exercises, Exercise 2, p.5"
    checked: original
    note: "출처는 클라인 모형에서 다면체의 폐포가 닫힌 단위 원판에 든 유클리드 다면체라고 적는다. (1)과 같은 생각이다. Exercise 2 는 볼록 껍질이 잘 정의되고, 한 초평면에 들지 않는 유한 개의 점의 볼록 껍질이 다면체라는 연습문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 선분 $[z, w]_{\mathfrak{H}}$는 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 등거리사상은 [[hyperbolic-isometry|쌍곡 등거리사상]], 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 반평면은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 쌍곡 원판은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], $\operatorname{Kl}$은 [[klein-model|클라인 모형]]의 것이다. $\mathbb{R}^2$의 볼록집합은 [[convex-set|볼록집합]], 볼록 껍질 $\operatorname{conv}$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. 내부와 폐포는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다.

**쌍곡 볼록집합.** $S \subseteq \mathfrak{H}$가 **쌍곡 볼록**(hyperbolically convex)인 것은 정확히 $S$의 모든 원소 $z$, $w$에서 $[z, w]_{\mathfrak{H}} \subseteq S$일 때이다. 상반평면의 점을 $\mathbb{R}^2$의 점으로 보고 유클리드 선분으로 말하는 볼록과는 다른 말이다.

**쌍곡 볼록 껍질.** $S \subseteq \mathfrak{H}$일 때 $S$를 포함하는 쌍곡 볼록집합 전체의 교집합을 $S$의 **쌍곡 볼록 껍질**(hyperbolic convex hull)이라 한다. $\mathfrak{H}$ 자신이 쌍곡 볼록이므로 그런 집합은 있다.

다음이 성립한다. 아래에서 $S \subseteq \mathfrak{H}$이다.

1. (**클라인 모형으로 옮기기**) $S$가 쌍곡 볼록인 것은 정확히 $\operatorname{Kl}(S)$가 $\mathbb{R}^2$의 볼록집합일 때이다. 쌍곡 볼록집합은 $\mathfrak{H}$의 연결 부분집합이다.
2. (**예**) $\emptyset$, 한 점 집합, $\mathfrak{H}$, 쌍곡 직선, 쌍곡 반직선, 쌍곡 선분, 열린 쌍곡 반평면과 닫힌 쌍곡 반평면, 열린 쌍곡 원판과 닫힌 쌍곡 원판은 쌍곡 볼록이다.
3. (**연산**)
   - (i) $\mathcal{C}$가 공집합이 아닌 $\mathfrak{H}$의 집합족이고 원소가 모두 쌍곡 볼록이면 $\bigcap \mathcal{C}$는 쌍곡 볼록이다. 특히 몇 개의 쌍곡 반평면의 교집합은 쌍곡 볼록이다.
   - (ii) $f$가 쌍곡 등거리사상이면, $S$가 쌍곡 볼록인 것은 정확히 $f(S)$가 쌍곡 볼록일 때이다.
4. (**쌍곡 볼록 껍질**) $S$의 쌍곡 볼록 껍질을 $H$라 하자.
   - (i) $H$는 $S$를 포함하는 가장 작은 쌍곡 볼록집합이고 $\operatorname{Kl}(H) = \operatorname{conv}\operatorname{Kl}(S)$이다. $S$가 쌍곡 반평면에 포함되면 $H$도 그렇다.
   - (ii) $S \ne \emptyset$이고 $y \in \mathfrak{H}$이면, $S \cup \{y\}$의 쌍곡 볼록 껍질은 $u \in H$마다 둔 $[u, y]_{\mathfrak{H}}$의 합집합이다. 특히 두 점 집합 $\{z, w\}$의 쌍곡 볼록 껍질은 $[z, w]_{\mathfrak{H}}$이다.
   - (iii) $S$가 유한집합이면 $H$는 콤팩트이다. 더 일반으로 $S$가 콤팩트이면 $H$도 콤팩트이다.
5. (**내부와 폐포**) $S$가 쌍곡 볼록이라 하자.
   - (i) $u$가 $S$의 내부의 점이고 $z$가 $S$의 폐포의 점이면, $[u, z]_{\mathfrak{H}}$의 $z$가 아닌 모든 점은 $S$의 내부에 든다.
   - (ii) $S$의 내부와 폐포는 쌍곡 볼록이다.
   - (iii) $S$의 내부가 공집합이 아니면 $S$의 폐포는 $S$의 내부의 폐포이다. 특히 $S$가 닫힌집합이고 내부가 공집합이 아니면 $S$는 그 내부의 폐포이다.
:::

:::english
Hyperbolic segments $[z, w]_{\mathfrak{H}}$, hyperbolic isometries, hyperbolic lines, hyperbolic half-planes, hyperbolic discs, and $\operatorname{Kl}$ are those of their entries. Convex sets in $\mathbb{R}^2$ and the convex hull $\operatorname{conv}$ are those of their entries. Interior and closure are taken in $\mathfrak{H}$.

**Hyperbolically convex sets.** A set $S \subseteq \mathfrak{H}$ is **hyperbolically convex** if $[z, w]_{\mathfrak{H}} \subseteq S$ for all $z$, $w$ in $S$. This differs from convexity in terms of euclidean segments, with points of the upper half-plane regarded as points of $\mathbb{R}^2$.

**Hyperbolic convex hull.** For $S \subseteq \mathfrak{H}$, the intersection of all hyperbolically convex sets containing $S$ is the **hyperbolic convex hull** of $S$. Such sets exist, since $\mathfrak{H}$ itself is hyperbolically convex.

The following hold. Below, $S \subseteq \mathfrak{H}$.

1. (**Transfer to the Klein model**) $S$ is hyperbolically convex if and only if $\operatorname{Kl}(S)$ is a convex set in $\mathbb{R}^2$. A hyperbolically convex set is a connected subset of $\mathfrak{H}$.
2. (**Examples**) The empty set, one-point sets, $\mathfrak{H}$, hyperbolic lines, hyperbolic rays, hyperbolic segments, open and closed hyperbolic half-planes, and open and closed hyperbolic discs are hyperbolically convex.
3. (**Operations**)
   - (i) If $\mathcal{C}$ is a nonempty family of subsets of $\mathfrak{H}$ all of whose members are hyperbolically convex, then $\bigcap \mathcal{C}$ is hyperbolically convex. In particular an intersection of several hyperbolic half-planes is hyperbolically convex.
   - (ii) If $f$ is a hyperbolic isometry, then $S$ is hyperbolically convex if and only if $f(S)$ is hyperbolically convex.
4. (**Hyperbolic convex hull**) Let $H$ be the hyperbolic convex hull of $S$.
   - (i) $H$ is the smallest hyperbolically convex set containing $S$, and $\operatorname{Kl}(H) = \operatorname{conv}\operatorname{Kl}(S)$. If $S$ is contained in a hyperbolic half-plane, so is $H$.
   - (ii) If $S \ne \emptyset$ and $y \in \mathfrak{H}$, then the hyperbolic convex hull of $S \cup \{y\}$ is the union of the segments $[u, y]_{\mathfrak{H}}$ over $u \in H$. In particular the hyperbolic convex hull of a two-point set $\{z, w\}$ is $[z, w]_{\mathfrak{H}}$.
   - (iii) If $S$ is finite, then $H$ is compact. More generally, if $S$ is compact, so is $H$.
5. (**Interior and closure**) Let $S$ be hyperbolically convex.
   - (i) If $u$ is a point of the interior of $S$ and $z$ is a point of the closure of $S$, then every point of $[u, z]_{\mathfrak{H}}$ other than $z$ lies in the interior of $S$.
   - (ii) The interior and the closure of $S$ are hyperbolically convex.
   - (iii) If the interior of $S$ is nonempty, the closure of $S$ is the closure of the interior of $S$. In particular, if $S$ is closed and has nonempty interior, then $S$ is the closure of its interior.
:::

## 직관

두 점을 고르면 그 사이의 가장 짧은 길이 집합 밖으로 나가지 않는다는 뜻입니다. 길의 모양은 상반평면의 거리로 따집니다. 그래서 유클리드 평면의 눈으로 보면 오목해 보이는 집합도 쌍곡 볼록일 수 있고, 반듯한 볼록집합도 쌍곡 볼록이 아닐 수 있습니다.

클라인 모형으로 옮기면 가장 짧은 길이 곧은 선분이 되므로 두 말이 하나가 됩니다. 덕분에 유클리드 평면의 볼록집합에서 알던 것을 거의 그대로 가져올 수 있습니다. 교집합, 볼록 껍질, 점 하나를 더할 때의 껍질이 모두 그렇습니다.

(5)는 다각형을 다룰 때 쓰입니다. 내부의 점에서 가장자리의 점으로 걸어가면 도착하기 직전까지 줄곧 내부에 있습니다. 그래서 닫힌 볼록집합에는 안쪽 없이 가늘게 튀어나온 부분이 없습니다. 내부가 비어 있으면 사정이 달라져서, 쌍곡 선분은 닫힌 쌍곡 볼록집합이지만 내부의 폐포는 공집합입니다.

## 증명

:::idea
$\operatorname{Kl}$은 쌍곡 선분을 유클리드 선분으로 보내는 위상동형사상이므로, (5)까지 모두 $\mathbb{R}^2$의 볼록집합에 관한 말로 바뀐다. (5)에서는 내부의 점을 중심으로 하는 작은 공을 끝점 쪽으로 줄여 가며 옮긴다.
:::

:::hint
$K \subseteq \mathbb{R}^2$가 볼록이고 $B(c, r) \subseteq K$이고 $x \in K$이면, $0 \le t < 1$일 때 $(1 - t)c + tx$를 중심으로 하고 반지름이 $(1 - t)r$인 공은 $K$에 포함되는가?
:::

:::proof
"클라인 (2)"는 [[klein-model|클라인 모형]], "반직선 (6)"은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], "두 쪽 (3)"은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "껍질 (2)"는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 번호이다. $D = B(0_{\mathbb{R}^2}, 1)$로 쓴다. $\operatorname{Kl} : \mathfrak{H} \to D$는 위상동형사상이고 $D$는 $\mathbb{R}^2$의 볼록인 열린집합이다.

**1의 증명.** 클라인 (2)의 (iv)에 의해 $\operatorname{Kl}([z, w]_{\mathfrak{H}})$는 $\operatorname{Kl}(z)$와 $\operatorname{Kl}(w)$를 잇는 유클리드 선분이고 $\operatorname{Kl}$은 단사이므로, $[z, w]_{\mathfrak{H}} \subseteq S$인 것은 그 선분이 $\operatorname{Kl}(S)$에 포함되는 것과 같다. $\mathbb{R}^2$의 볼록집합은 연결이고 연결집합의 연속 상은 연결이다([[convex-set|볼록집합]]의 (5), [[continuous-image-of-connected]]의 (2)).

**2의 증명.** 앞의 셋은 정의에서 분명하다. $L$이 쌍곡 직선이면 반직선 (2)의 (i)이고, 쌍곡 반직선과 쌍곡 선분에서는 거리 매개의 매개변수로 읽으면 같은 (i)이다. 닫힌 쌍곡 반평면과 열린 쌍곡 반평면은 두 쪽 (3)의 (i)이다. 중심이 $p$인 쌍곡 원판은, $h_B(p) = i$인 $h_B$로 옮기면([[hyperbolic-isometry|쌍곡 등거리사상]]의 (4)) 중심이 $i$이고 반지름이 같은 쌍곡 원판이 된다. 클라인 (4)와 $\tanh$의 단조성에 의해 반지름이 $r$인 이 쌍곡 원판의 상은 $\lVert x \rVert < \tanh r$ 또는 $\lVert x \rVert \le \tanh r$인 점의 집합이고, 이것은 $\mathbb{R}^2$에서 볼록이다. (1)과 아래의 (3)의 (ii)를 쓴다.

**3의 증명.** (i) 교집합의 두 점을 잇는 쌍곡 선분은 $\mathcal{C}$의 원소마다 포함된다. (ii) 반직선 (6)에 의해 $f([z, w]_{\mathfrak{H}}) = [f(z), f(w)]_{\mathfrak{H}}$이고 $f$는 단사이므로, $[z, w]_{\mathfrak{H}} \subseteq S$인 것은 $[f(z), f(w)]_{\mathfrak{H}} \subseteq f(S)$인 것과 같다.

**4의 증명.** (i) $H$는 (3)의 (i)에 의해 쌍곡 볼록이고, $S$를 포함하는 쌍곡 볼록집합에는 모두 포함된다. $\operatorname{conv}\operatorname{Kl}(S)$는 $\operatorname{Kl}(S)$를 포함하는 가장 작은 볼록집합이고(껍질 (2)) $D$가 볼록이므로 $D$에 포함된다. (1)에 의해 $\operatorname{Kl}$은 $S$를 포함하는 쌍곡 볼록집합과 $\operatorname{Kl}(S)$를 포함하고 $D$에 포함되는 볼록집합을 포함 관계를 지키며 하나씩 짝짓는다. 따라서 가장 작은 것끼리 짝이 된다. 쌍곡 반평면은 쌍곡 볼록이므로 $S$를 포함하면 $H$도 포함한다.

(ii) 껍질 (5)에 의해 $\operatorname{conv}(\operatorname{Kl}(S) \cup \{\operatorname{Kl}(y)\})$는 $x \in \operatorname{conv}\operatorname{Kl}(S)$마다 둔, $x$와 $\operatorname{Kl}(y)$를 잇는 선분의 합집합이다. (i)과 클라인 (2)의 (iv)로 옮긴다. $S = \{z\}$, $y = w$이면 $H = \{z\}$이다.

(iii) 유한집합은 콤팩트이므로 $S$가 콤팩트인 경우를 보이면 된다. $\operatorname{Kl}(S)$는 콤팩트이고([[continuous-image-of-compact]]의 (1)) [[convex-hull-of-compact-set|콤팩트 집합과 열린집합의 볼록 껍질]]의 (1)에 의해 $\operatorname{conv}\operatorname{Kl}(S)$도 콤팩트이다. $H$는 이것의 $\operatorname{Kl}^{-1}$에 의한 연속 상이다.

**5의 증명.** $K = \operatorname{Kl}(S)$는 $D$에 포함되는 볼록집합이다. $D$는 열린집합이고 $\operatorname{Kl}$은 위상동형사상이므로, $S$의 내부의 상은 $\mathbb{R}^2$에서의 $K$의 내부이고 $S$의 폐포의 상은 $\overline{K} \cap D$이다($\overline{K}$는 $\mathbb{R}^2$에서의 폐포).

(i) $c = \operatorname{Kl}(u)$, $x = \operatorname{Kl}(z)$로 두면 $B(c, r) \subseteq K$인 $r > 0$이 있고 $x \in \overline{K}$이다. $0 \le t < 1$이고 $q = (1 - t)c + tx$라 하자. $q$가 $K$의 내부에 든다는 것을 보이면 된다. $t = 0$이면 분명하므로 $t > 0$이라 하자. $\varepsilon = \dfrac{(1 - t)r}{2t}$로 두고 $\lVert x' - x \rVert < \varepsilon$인 $x' \in K$를 잡는다. $\lVert h \rVert < \dfrac{(1 - t)r}{2}$이면
$$
\begin{aligned}
q + h &= (1 - t)c' + tx', \\
c' &= c + \frac{h + t(x - x')}{1 - t}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\lVert c' - c \rVert \\
&\quad < \frac{1}{1 - t}\Bigl(\frac{(1 - t)r}{2} + \frac{(1 - t)r}{2}\Bigr) \\
&\quad = r
\end{aligned}
$$
이다. $c'$, $x' \in K$이므로 $q + h \in K$이다. 따라서 $B\bigl(q, \tfrac{(1 - t)r}{2}\bigr) \subseteq K$이다.

(ii) $u$, $z$가 내부의 점이면 (i)에 의해 $[u, z]_{\mathfrak{H}}$의 $z$가 아닌 점은 내부에 들고 $z$도 그렇다. $x$, $y \in \overline{K} \cap D$이고 $0 \le t \le 1$이라 하자. $\varepsilon > 0$이면 $\lVert x' - x \rVert < \varepsilon$, $\lVert y' - y \rVert < \varepsilon$인 $x'$, $y' \in K$가 있고 $(1 - t)x' + ty' \in K$와 $(1 - t)x + ty$의 거리는 $\varepsilon$보다 작다. 따라서 $(1 - t)x + ty \in \overline{K}$이고, $D$가 볼록이므로 $D$에도 든다. (1)을 쓴다.

(iii) 내부는 $S$에 포함되므로 내부의 폐포는 $S$의 폐포에 포함된다. $u$가 내부의 점이고 $z$가 $S$의 폐포의 점이면, $z = u$일 때는 분명하고 $z \ne u$일 때는 (i)에 의해 $[u, z]_{\mathfrak{H}}$에서 $z$에 얼마든지 가까운 $z$가 아닌 점이 내부에 든다(반직선 (3)). 따라서 $z$는 내부의 폐포에 든다. $S$가 닫힌집합이면 $S$는 자신의 폐포이다.
:::

## 예시와 반례

:::example[유클리드의 눈으로는 오목한 쌍곡 볼록집합]
$|z| = 1$이 정하는 닫힌 쌍곡 반평면 $\{z \in \mathfrak{H} : |z| \ge 1\}$은 (2)에 의해 쌍곡 볼록입니다. 그림에서 $\tfrac{1}{10}(\pm 6 + 8i)$를 잇는 유클리드 선분은 반원 안으로 들어가지만, 두 점을 잇는 쌍곡 선분은 $|z| = 1$ 위의 호입니다.
:::

:::counterexample[유클리드의 눈으로는 볼록한데 쌍곡 볼록이 아닌 집합]
$S = \{z \in \mathfrak{H} : \operatorname{Im} z \le 1\}$은 유클리드 평면에서 볼록한 띠입니다. $\pm 1 + i$는 $S$의 점이고, 두 점을 지나는 쌍곡 직선은 $|z| = \sqrt{2}$입니다. 두 점의 쌍곡 중점 $\sqrt{2}\,i$는 허수부가 $1$보다 크므로 $S$에 들지 않습니다.
:::

:::example[세 점의 쌍곡 볼록 껍질]
$i$, $2i$, $1 + i$의 쌍곡 볼록 껍질의 상은 $\mathbb{R}^2$에서 $(0, 0)$, $(0, \tfrac{3}{5})$, $(\tfrac{2}{3}, \tfrac{1}{3})$을 꼭짓점으로 하는 유클리드 삼각형입니다. (4)의 (ii)에 의해 이 껍질은 $u \in [i, 2i]_{\mathfrak{H}}$마다 $u$와 $1 + i$를 쌍곡 선분으로 이은 것을 모두 모은 집합입니다.
:::

:::counterexample[내부가 공집합인 닫힌 쌍곡 볼록집합]
$[i, 2i]_{\mathfrak{H}}$는 콤팩트한 쌍곡 볼록집합이고 내부가 공집합입니다. 그 내부의 폐포는 공집합이므로 $[i, 2i]_{\mathfrak{H}}$와 다릅니다. (5)의 (iii)에서 내부가 공집합이 아니라는 가정이 필요한 까닭입니다.
:::

## 확인 질문

:::check[두 쌍곡 볼록집합의 합집합은 쌍곡 볼록인가?]
그렇지 않을 수 있습니다. 서로 다른 두 점 $z$, $w$에 대하여 $\{z\}$와 $\{w\}$는 쌍곡 볼록이지만, $\{z, w\}$는 무한집합인 $[z, w]_{\mathfrak{H}}$를 포함하지 않습니다.
:::

:::check[유한집합 $S$의 점이 모두 한 쌍곡 직선 $L$에 들면 $S$의 쌍곡 볼록 껍질은 어떤 집합인가?]
$S$가 공집합이면 공집합이고, 아니면 $L$에 포함되는 쌍곡 선분이거나 한 점입니다. $L$의 거리 매개에서 $S$의 매개변수 가운데 가장 작은 것과 가장 큰 것을 두 끝으로 하는 쌍곡 선분은 $S$를 포함하는 쌍곡 볼록집합이고, 두 끝을 원소로 갖는 쌍곡 볼록집합은 이 선분을 포함합니다.
:::
