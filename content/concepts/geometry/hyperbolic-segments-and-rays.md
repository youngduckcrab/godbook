---
title: 쌍곡 선분과 반직선
title_en: Hyperbolic Segments and Rays
aliases: [쌍곡 선분, 쌍곡 반직선, 쌍곡 중점, 거리 매개, hyperbolic segment, hyperbolic ray, hyperbolic midpoint]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 직선은 실수 전체와 거리를 보존하는 전단사로 이어진다. 두 점의 쌍곡 선분을 삼각부등식이 등호가 되는 점 전체로 정의하고, 선분 위의 점이 한 끝에서의 거리로 정해진다는 것과 중점이 하나라는 것을 보인다. 쌍곡 반직선은 이상점 하나로 가고, 한 점에서 한 이상점으로 가는 반직선은 하나이다. 쌍곡 등거리사상은 이것들을 모두 옮긴다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, interval, injective-surjective-bijective, inverse-function, function-composition, metric-space, open-ball, metric-completion, connected-space, continuous-image-of-connected, connected-subsets-of-reals, compact-space, continuous-image-of-compact, closed-interval-is-compact, exponential-function, natural-logarithm, complex-number, complex-conjugate, modulus-of-complex-number, open-set-in-metric-space, extended-complex-plane, moebius-transformation, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, shortest-curves-in-the-half-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "12 Hyperbolic plane, A The conformal disc model, Hyperbolic lines, p.92; C Auxiliary statements, 12.9 Lemma, p.95–96; D Axioms, 12.14 Claim, p.98, 12.15 Claim, p.99"
    checked: original
    note: "출처는 h-line 의 호를 'h-segments' 라 부르고 [PQ]_h 로 쓰며, h-line 에서 한 점의 한쪽 부분을 'h-half-line' 이라 한다. 12.15 는 h-line 에서 실수로 가는 전단사 ι(X) = ln(AX/XB) 가 h-distance 를 보존한다는 것이고 (1)의 앞부분과 같다. 12.14 의 등호 조건으로 보면 출처의 h-segment 는 이 항목의 쌍곡 선분과 같은 집합이다. 이 항목은 두 끝점이 같을 때도 정의한다."
  - ref: martelli-geometric-topology
    loc: "2.1.5 Lines, Proposition 2.1.12, p.48–49; 2.1.9 Geodesics in the conformal models, Proposition 2.1.24, p.55"
    checked: original
    note: "출처의 세로 측지선 t 에서의 값이 (x₁, …, x_{n−1}, e^t) 인 곡선은 (1)의 허수축의 거리 매개와 같은 꼴이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, B Perpendicular bisector, 5.2 Theorem, p.37–38"
    checked: original
    note: "두 점에서 같은 거리에 있는 점 전체가 수직이등분선이라는 것이다. 반례 '두 점에서 같은 거리에 있는 점은 중점이 아닐 수 있다'의 점은 그 직선 위의 중점이 아닌 점이다."
  - ref: mathlib4-upper-half-plane
    loc: "isometry_vertical_line, Mathlib/Analysis/Complex/UpperHalfPlane/Metric.lean:311–314"
    checked: original
    note: "출처는 실수부가 a 이고 허수부가 exp y 인 점을 y 에 대응시키는 함수가 거리를 보존한다는 것을 증명한다. a = 0 이면 (1)의 (i)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$ 위의 쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡 직선과 허수축, 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 등거리사상과 $h_A$, $\operatorname{ref}_0$은 [[hyperbolic-isometry|쌍곡 등거리사상]]의 것이다. $\mathbb{P}^1(\mathbb{C})$와 그 열린집합, $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]]의 것이다. 전단사는 [[injective-surjective-bijective|단사·전사·전단사]]의 것이다.

**거리 매개.** $L$이 쌍곡 직선일 때, 전단사 $\sigma : \mathbb{R} \to L$이 $L$의 **거리 매개**인 것은 정확히 모든 실수 $s$, $t$에서 $d_{\mathfrak{H}}(\sigma(s), \sigma(t)) = |s - t|$일 때이다.

**쌍곡 선분.** $z$, $w \in \mathfrak{H}$에 대하여
$$
\begin{aligned}
[z, w]_{\mathfrak{H}} = &\{u \in \mathfrak{H} : \\
&\ \ d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w) \\
&\quad = d_{\mathfrak{H}}(z, w)\}
\end{aligned}
$$
를 $z$와 $w$를 끝점으로 하는 **쌍곡 선분**(hyperbolic segment)이라 한다. 이것은 [[shortest-curves-in-the-half-plane|두 점을 잇는 가장 짧은 곡선]]의 집합 $S(z, w)$이다. $z = w$이면 $[z, z]_{\mathfrak{H}} = \{z\}$이다. 실수의 닫힌구간 $[a, b]$나 $\mathbb{P}^1(\mathbb{C})$의 점 $[z : w]$와 다른 기호이고, 아래첨자 $\mathfrak{H}$를 늘 붙인다.

**쌍곡 반직선.** $\sigma$가 쌍곡 직선 $L$의 거리 매개이고 $t_0$이 실수일 때 집합
$$
\{\sigma(t) : t_0 \le t\}
$$
를 $\sigma(t_0)$에서 **시작하는** $L$의 **쌍곡 반직선**(hyperbolic ray)이라 한다. $R$이 $z$에서 시작하는 쌍곡 반직선이고 $P$가 이상점일 때, $R$이 **$P$로 간다**는 것은 $P$를 원소로 갖는 $\mathbb{P}^1(\mathbb{C})$의 모든 열린집합 $U$에 대하여 실수 $r$이 있어, $r < d_{\mathfrak{H}}(z, u)$인 모든 $u \in R$에서 $\jmath(u) \in U$라는 뜻이다.

다음이 성립한다. 아래에서 $z$, $w$, $u$는 $\mathfrak{H}$의 점이고 $L$은 쌍곡 직선이다.

1. (**거리 매개**)
   - (i) 실수 $t$에서의 값이 $i\exp(t)$인 함수는 허수축의 거리 매개이다. $z \in L$이면 $\sigma(0) = z$인 $L$의 거리 매개 $\sigma$가 있다.
   - (ii) $\sigma$가 $L$의 거리 매개이면, $L$의 거리 매개는 정확히 $t$에서의 값이 $\sigma(t_0 + t)$이거나 $\sigma(t_0 - t)$인 함수들이다($t_0$은 실수).
   - (iii) 함수 $\tau : \mathbb{R} \to \mathfrak{H}$가 모든 실수 $s$, $t$에서 $d_{\mathfrak{H}}(\tau(s), \tau(t)) = |s - t|$를 만족하면, $\tau(\mathbb{R})$는 쌍곡 직선이고 $\tau$는 그 거리 매개이다.
2. (쌍곡 선분)
   - (i) $\sigma$가 $L$의 거리 매개이고 $s \le t$이면 $[\sigma(s), \sigma(t)]_{\mathfrak{H}} = \{\sigma(r) : s \le r \le t\}$이다. 따라서 $z$, $w \in L$이면 $[z, w]_{\mathfrak{H}} \subseteq L$이다.
   - (ii) $[z, w]_{\mathfrak{H}} = [w, z]_{\mathfrak{H}}$이고, $[z, w]_{\mathfrak{H}}$는 콤팩트이고 연결이다.
   - (iii) $u \in [z, w]_{\mathfrak{H}}$이면 $[z, u]_{\mathfrak{H}} \cup [u, w]_{\mathfrak{H}} = [z, w]_{\mathfrak{H}}$이고 $[z, u]_{\mathfrak{H}} \cap [u, w]_{\mathfrak{H}} = \{u\}$이다.
   - (iv) $z$, $w$, $u$가 한 쌍곡 직선에 드는 것은 정확히 셋 가운데 하나가 나머지 둘을 끝점으로 하는 쌍곡 선분에 들 때이다. 따라서 $z$, $w$, $u$를 모두 원소로 갖는 쌍곡 직선이 없으면 $d_{\mathfrak{H}}(z, w) < d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w)$이다.
3. (**거리로 정해지는 점과 중점**) $0 \le s \le d_{\mathfrak{H}}(z, w)$이면 $d_{\mathfrak{H}}(z, u) = s$이고 $d_{\mathfrak{H}}(u, w) = d_{\mathfrak{H}}(z, w) - s$인 $u \in \mathfrak{H}$는 정확히 하나이고, $[z, w]_{\mathfrak{H}}$에 든다. 특히 $d_{\mathfrak{H}}(z, u) = d_{\mathfrak{H}}(u, w) = \tfrac{1}{2}d_{\mathfrak{H}}(z, w)$인 점 $u$는 정확히 하나이다. 이 점을 $z$와 $w$의 **쌍곡 중점**(hyperbolic midpoint)이라 한다.
4. (쌍곡 반직선) $z \in L$이면 $z$에서 시작하는 $L$의 쌍곡 반직선은 정확히 둘이다. 둘의 합집합은 $L$이고 교집합은 $\{z\}$이다. 둘은 각각 $L$의 두 이상점 가운데 하나로 가고, 서로 다른 이상점으로 간다. 쌍곡 반직선 하나가 가는 이상점은 하나뿐이다. $R$이 $z$에서 시작하는 쌍곡 반직선이고 $0 \le s$이면 $d_{\mathfrak{H}}(z, u) = s$인 $u \in R$은 정확히 하나이다.
5. (반직선 정하기) $z \ne w$이면 $z$에서 시작하고 $w$를 원소로 갖는 쌍곡 반직선은 정확히 하나이고, $[z, w]_{\mathfrak{H}}$를 포함한다. $P$가 이상점이면 $z$에서 시작하여 $P$로 가는 쌍곡 반직선은 정확히 하나이다.
6. (**등거리사상으로 옮기기**) $f : \mathfrak{H} \to \mathfrak{H}$가 쌍곡 등거리사상이면 $f([z, w]_{\mathfrak{H}}) = [f(z), f(w)]_{\mathfrak{H}}$이고, $f(L)$은 쌍곡 직선이며, $z$에서 시작하는 쌍곡 반직선의 $f$에 의한 상은 $f(z)$에서 시작하는 쌍곡 반직선이다. $R$이 이상점 $P$로 가면, $A$의 성분이 실수이고 $\det A > 0$일 때 $h_A(R)$은 $AP$로 가고, $P = [s : t]$($s$, $t$는 실수)일 때 $\operatorname{ref}_0(R)$은 $[-s : t]$로 간다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$ on the upper half-plane $\mathfrak{H}$, hyperbolic lines, the imaginary axis, ideal points, hyperbolic isometries, $h_A$ and $\operatorname{ref}_0$, the space $\mathbb{P}^1(\mathbb{C})$ with its open sets and $\jmath(z) = [z : 1]$, and bijections are those of their entries.

**Distance parametrization.** For a hyperbolic line $L$, a bijection $\sigma : \mathbb{R} \to L$ is a **distance parametrization** of $L$ if and only if $d_{\mathfrak{H}}(\sigma(s), \sigma(t)) = |s - t|$ for all real numbers $s$, $t$.

**Hyperbolic segments.** For $z$, $w \in \mathfrak{H}$, the set
$$
\begin{aligned}
[z, w]_{\mathfrak{H}} = &\{u \in \mathfrak{H} : \\
&\ \ d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w) \\
&\quad = d_{\mathfrak{H}}(z, w)\}
\end{aligned}
$$
is called the **hyperbolic segment** with endpoints $z$ and $w$. It is the set $S(z, w)$ of the entry on shortest curves. If $z = w$, then $[z, z]_{\mathfrak{H}} = \{z\}$. This notation differs from the closed interval $[a, b]$ of real numbers and from the point $[z : w]$ of $\mathbb{P}^1(\mathbb{C})$, and we always write the subscript $\mathfrak{H}$.

**Hyperbolic rays.** If $\sigma$ is a distance parametrization of a hyperbolic line $L$ and $t_0$ is a real number, the set
$$
\{\sigma(t) : t_0 \le t\}
$$
is called a **hyperbolic ray** of $L$ **starting at** $\sigma(t_0)$. If $R$ is a hyperbolic ray starting at $z$ and $P$ is an ideal point, we say that $R$ **goes to $P$** if for every open set $U$ of $\mathbb{P}^1(\mathbb{C})$ containing $P$ there is a real number $r$ such that $\jmath(u) \in U$ for every $u \in R$ with $r < d_{\mathfrak{H}}(z, u)$.

The following hold. Below, $z$, $w$, $u$ are points of $\mathfrak{H}$ and $L$ is a hyperbolic line.

1. (**Distance parametrizations**)
   - (i) The function whose value at a real number $t$ is $i\exp(t)$ is a distance parametrization of the imaginary axis. If $z \in L$, there is a distance parametrization $\sigma$ of $L$ with $\sigma(0) = z$.
   - (ii) If $\sigma$ is a distance parametrization of $L$, the distance parametrizations of $L$ are exactly the functions whose value at $t$ is $\sigma(t_0 + t)$ or $\sigma(t_0 - t)$ for a real number $t_0$.
   - (iii) If a function $\tau : \mathbb{R} \to \mathfrak{H}$ satisfies $d_{\mathfrak{H}}(\tau(s), \tau(t)) = |s - t|$ for all real numbers $s$, $t$, then $\tau(\mathbb{R})$ is a hyperbolic line and $\tau$ is a distance parametrization of it.
2. (Hyperbolic segments)
   - (i) If $\sigma$ is a distance parametrization of $L$ and $s \le t$, then $[\sigma(s), \sigma(t)]_{\mathfrak{H}} = \{\sigma(r) : s \le r \le t\}$. Hence $[z, w]_{\mathfrak{H}} \subseteq L$ if $z$, $w \in L$.
   - (ii) $[z, w]_{\mathfrak{H}} = [w, z]_{\mathfrak{H}}$, and $[z, w]_{\mathfrak{H}}$ is compact and connected.
   - (iii) If $u \in [z, w]_{\mathfrak{H}}$, then $[z, u]_{\mathfrak{H}} \cup [u, w]_{\mathfrak{H}} = [z, w]_{\mathfrak{H}}$ and $[z, u]_{\mathfrak{H}} \cap [u, w]_{\mathfrak{H}} = \{u\}$.
   - (iv) $z$, $w$, $u$ lie on one hyperbolic line if and only if one of the three lies in the hyperbolic segment whose endpoints are the other two. Hence, if no hyperbolic line contains all of $z$, $w$, $u$, then $d_{\mathfrak{H}}(z, w) < d_{\mathfrak{H}}(z, u) + d_{\mathfrak{H}}(u, w)$.
3. (**Points determined by distances, and midpoints**) If $0 \le s \le d_{\mathfrak{H}}(z, w)$, there is exactly one $u \in \mathfrak{H}$ with $d_{\mathfrak{H}}(z, u) = s$ and $d_{\mathfrak{H}}(u, w) = d_{\mathfrak{H}}(z, w) - s$, and it lies in $[z, w]_{\mathfrak{H}}$. In particular there is exactly one point $u$ with $d_{\mathfrak{H}}(z, u) = d_{\mathfrak{H}}(u, w) = \tfrac{1}{2}d_{\mathfrak{H}}(z, w)$. It is called the **hyperbolic midpoint** of $z$ and $w$.
4. (Hyperbolic rays) If $z \in L$, there are exactly two hyperbolic rays of $L$ starting at $z$. Their union is $L$ and their intersection is $\{z\}$. Each goes to one of the two ideal points of $L$, and they go to different ones. A hyperbolic ray goes to only one ideal point. If $R$ is a hyperbolic ray starting at $z$ and $0 \le s$, there is exactly one $u \in R$ with $d_{\mathfrak{H}}(z, u) = s$.
5. (Determining a ray) If $z \ne w$, there is exactly one hyperbolic ray starting at $z$ and containing $w$, and it contains $[z, w]_{\mathfrak{H}}$. If $P$ is an ideal point, there is exactly one hyperbolic ray starting at $z$ and going to $P$.
6. (**Moving by isometries**) If $f : \mathfrak{H} \to \mathfrak{H}$ is a hyperbolic isometry, then $f([z, w]_{\mathfrak{H}}) = [f(z), f(w)]_{\mathfrak{H}}$, $f(L)$ is a hyperbolic line, and the image under $f$ of a hyperbolic ray starting at $z$ is a hyperbolic ray starting at $f(z)$. If $R$ goes to the ideal point $P$, then $h_A(R)$ goes to $AP$ for every real matrix $A$ with $\det A > 0$, and $\operatorname{ref}_0(R)$ goes to $[-s : t]$ if $P = [s : t]$ with $s$, $t$ real.
:::

## 직관

쌍곡 직선은 그림에서는 반원이나 세로 반직선이지만, 그 위에 사는 사람이 쌍곡 거리로 눈금을 새기면 양쪽으로 끝없이 이어지는 실수의 눈금자입니다. 허수축에서는 높이 $1$인 곳에 눈금 $0$을, 높이 $\exp(t)$인 곳에 눈금 $t$를 새기면 됩니다. 다른 쌍곡 직선은 허수축을 옮긴 것이므로 같은 눈금을 옮겨 새기면 됩니다.

눈금이 있으면 선분과 반직선은 실수의 구간을 옮긴 것입니다. 선분을 "삼각부등식이 등호인 점 전체"로 정의한 까닭은 이 말에 그림도 직선도 나오지 않기 때문입니다. 거리만으로 적힌 정의이므로, 거리를 보존하는 사상은 선분을 선분으로 보냅니다.

반직선은 눈금이 한쪽으로 끝없이 커지는 쪽입니다. 그 끝은 상반평면 안에 없고 이상점입니다. 상반평면의 한 점에 서서 이상점 하나를 바라보는 방향이 꼭 하나라는 것이 (5)의 둘째 문장입니다.

## 증명

:::idea
허수축에서 모두 확인하고 일차분수변환으로 옮긴다. 허수축에서 선분은 앞 정리의 (1)이 알려 주고, 이상점으로 간다는 것은 허수부가 한없이 커지거나 $0$에 다가간다는 것이다. 등거리사상에 관한 말은 실수에서 실수로 가는 거리를 보존하는 함수가 $t_0 \pm t$ 꼴뿐이라는 것에서 나온다.
:::

:::hint
함수 $\varphi : \mathbb{R} \to \mathbb{R}$가 모든 $s$, $t$에서 $|\varphi(s) - \varphi(t)| = |s - t|$이면 $\varphi$는 어떤 꼴인가?
:::

:::hint
(6)에서 $f$가 전사라는 것을 가정하지 않는다. $f([z, w]_{\mathfrak{H}})$가 $[f(z), f(w)]_{\mathfrak{H}}$ 전체라는 것은 (3)의 유일성으로 보일 수 있다.
:::

:::proof
"거리 (5)"는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], "직선 (3)"은 [[hyperbolic-line|쌍곡 직선]], "최단 (1)"은 [[shortest-curves-in-the-half-plane|두 점을 잇는 가장 짧은 곡선]]의 번호이다.

**실수의 거리를 보존하는 함수.** 함수 $\varphi : \mathbb{R} \to \mathbb{R}$가 모든 실수 $s$, $t$에서 $|\varphi(s) - \varphi(t)| = |s - t|$라 하고 $t_0 = \varphi(0)$, $\psi(t) = \varphi(t) - t_0$으로 두자. $|\psi(t)| = |t|$이므로 $\psi(t)$는 $t$이거나 $-t$이다. $\psi(1) = e$로 두면 $e$는 $1$이거나 $-1$이다. 어떤 $t$에서 $\psi(t) = -et$라 하면 $|t - 1| = |\psi(t) - \psi(1)| = |-et - e| = |t + 1|$이므로 $t = 0$이다. 따라서 모든 $t$에서 $\psi(t) = et$이다. 곧 $\varphi$는 $t$에서의 값이 $t_0 + t$인 함수이거나 $t_0 - t$인 함수이고, 전단사이다.

**1의 (i), (ii)의 증명.** 거리 (5)에 의해 $d_{\mathfrak{H}}(i\exp(s), i\exp(t)) = |t - s|$이고, $\exp$는 $\mathbb{R}$에서 양의 실수 전체로의 전단사이므로 첫 문장이 성립한다. $z \in L$이면 직선 (6)의 (iii)에 의해 $h_B(L)$이 허수축이고 $h_B(z) = i$인 $B \in SL_2(\mathbb{R})$가 있다. $t$에서의 값이 $h_B^{-1}(i\exp(t))$인 함수는 $L$의 거리 매개이고 $0$에서의 값이 $z$이다. $\sigma$와 $\sigma'$이 $L$의 거리 매개이면 $\varphi = \sigma^{-1} \circ \sigma'$은 앞 문단의 조건을 만족하므로 $\sigma'(t)$는 $\sigma(t_0 + t)$이거나 $\sigma(t_0 - t)$이다. 거꾸로 그런 함수가 거리 매개인 것은 곧바로 확인된다.

**2의 (i)의 증명.** 허수축과 $\sigma(t) = i\exp(t)$이면 최단 (1)이다. 일반의 $L$에서는 $h_B(L)$이 허수축인 $B$를 잡는다. $h_B \circ \sigma$는 허수축의 거리 매개이므로 (1)의 (ii)에 의해 $t$에서의 값이 $i\exp(t_0 + t)$이거나 $i\exp(t_0 - t)$이다. 어느 쪽이나 $h_B(\sigma(s))$와 $h_B(\sigma(t))$ 사이의 점은 정확히 $s \le r \le t$인 $h_B(\sigma(r))$들이고, 최단 (1)의 마지막 문장에 의해 $h_B$는 $[\sigma(s), \sigma(t)]_{\mathfrak{H}}$를 그 집합으로 옮긴다.

**1의 (iii)의 증명.** $L$을 서로 다른 두 점 $\tau(0)$, $\tau(1)$을 지나는 쌍곡 직선이라 하자(직선 (3)). $t$가 실수이면 $0$, $1$, $t$ 가운데 하나는 나머지 둘 사이에 있고, 그 하나를 가운데로 한 삼각부등식이 $\tau$의 값에서 등호가 된다. $t$가 $0$이나 $1$이면 $\tau(t) \in L$은 분명하다. $0 < t < 1$이면 $\tau(t) \in [\tau(0), \tau(1)]_{\mathfrak{H}} \subseteq L$이다. $t < 0$이거나 $1 < t$이면 $\tau(0)$이나 $\tau(1)$ 가운데 하나가 다른 하나와 $\tau(t)$를 끝점으로 하는 쌍곡 선분에 들고, 세 점은 서로 다르다. 최단 (1)에 의해 그 선분은 끝점을 지나는 쌍곡 직선에 들므로, 이 직선은 $\tau(0)$과 $\tau(1)$을 지나 $L$과 같다. 따라서 $\tau(t) \in L$이다. $\sigma$를 $L$의 거리 매개라 하면 $\sigma^{-1} \circ \tau$는 첫 문단의 조건을 만족하므로 전단사이다. 그러므로 $\tau$는 $\mathbb{R}$에서 $L$로의 전단사이고 $L$의 거리 매개이다.

**2의 나머지의 증명.** $z \ne w$이면 두 점을 지나는 쌍곡 직선 $L$과 그 거리 매개 $\sigma$를 잡고 $z = \sigma(s)$, $w = \sigma(t)$로 쓴다. $\sigma$ 대신 $r$에서의 값이 $\sigma(-r)$인 거리 매개를 써도 되므로 $s < t$라 해도 된다. $z = w$이면 모든 것이 한 점 집합에 대한 말이다. (ii) 정의의 식은 $z$와 $w$에 대해 대칭이다. $\sigma$는 거리를 보존하므로 $d_{\mathfrak{H}}$에 관해 연속이고, $[z, w]_{\mathfrak{H}}$는 $\mathbb{R}$의 콤팩트이고 연결인 집합 $[s, t]$의 상이므로 콤팩트이고 연결이다([[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1), [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1), [[connected-subsets-of-reals]]의 (2), [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)). 두 성질은 $\mathbb{C}$의 거리로 따져도 같다([[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]]의 (3)). (iii) $u = \sigma(r)$이면 $s \le r \le t$이고, 구간 $\{x : s \le x \le r\}$와 $\{x : r \le x \le t\}$의 합집합과 교집합에 관한 말을 $\sigma$로 옮긴 것이다. (iv) 세 점이 한 쌍곡 직선에 들면 세 매개변수 가운데 하나가 나머지 둘 사이에 있으므로 (i)에 의해 그 점이 나머지 둘의 쌍곡 선분에 든다. 거꾸로 $u \in [z, w]_{\mathfrak{H}}$이면 $z \ne w$일 때는 $u$가 $z$, $w$를 지나는 쌍곡 직선에 들고, $z = w$이면 $u = z$이므로 $z$를 지나는 쌍곡 직선 하나를 잡으면 된다. 한 쌍곡 직선에 들지 않으면 $u \notin [z, w]_{\mathfrak{H}}$이므로 삼각부등식은 순부등호이다.

**3의 증명.** 조건을 만족하는 $u$는 $[z, w]_{\mathfrak{H}}$의 점이다. $z = w$이면 $s = 0$이고 $u = z$뿐이다. $z \ne w$이면 앞에서처럼 $z = \sigma(0)$, $w = \sigma(d)$($d = d_{\mathfrak{H}}(z, w)$)인 거리 매개를 잡는다. $u = \sigma(r)$($0 \le r \le d$)에서 $d_{\mathfrak{H}}(z, u) = r$이고 $d_{\mathfrak{H}}(u, w) = d - r$이므로 조건은 $r = s$와 같다.

**4의 증명.** $\sigma(0) = z$인 $L$의 거리 매개 $\sigma$를 잡자. (1)의 (ii)에 의해 $z$에서 시작하는 $L$의 쌍곡 반직선은 $\{\sigma(t) : 0 \le t\}$와 $\{\sigma(-t) : 0 \le t\}$ 둘이고, 합집합과 교집합에 관한 말이 나온다. $d_{\mathfrak{H}}(z, \sigma(\pm s)) = s$이므로 마지막 문장도 나온다.

이상점에 관한 말을 보이자. 먼저 $L$이 허수축이고 $z = i$라 하자. $U$가 $[1 : 0]$을 원소로 갖는 열린집합이면 확장된 복소평면의 (5)의 (i)에 의해 실수 $M \ge 0$이 있어 $|u| > M$이면 $\jmath(u) \in U$이다. $t > \ln(M + 1)$이면 $|i\exp(t)| > M$이므로 $\{i\exp(t) : 0 \le t\}$는 $[1 : 0]$으로 간다. $U$가 $\jmath(0)$을 원소로 갖는 열린집합이면 확장된 복소평면의 (4)에 의해 $\varepsilon > 0$이 있어 $|u| < \varepsilon$이면 $\jmath(u) \in U$이고, $t > -\ln \varepsilon$이면 $|i\exp(-t)| < \varepsilon$이므로 $\{i\exp(-t) : 0 \le t\}$는 $\jmath(0)$으로 간다.

$R$이 $P$로 가고 $A$의 성분이 실수이며 $\det A > 0$이면 $h_A(R)$은 $AP$로 간다. $R$이 $L$의 것이고 $\sigma$가 $L$의 거리 매개이면 $h_A \circ \sigma$는 쌍곡 직선 $h_A(L)$의 거리 매개이므로 $h_A(R)$은 쌍곡 반직선이다. 또 $U$가 $AP$를 원소로 갖는 열린집합이면 $A$가 정하는 변환은 위상동형사상이므로([[moebius-transformation|뫼비우스 변환]]의 (7)) $\{Q : AQ \in U\}$는 $P$를 원소로 갖는 열린집합이고, $A\jmath(u) = \jmath(h_A(u))$이며 $h_A$는 거리를 보존하기 때문이다. 일반의 $L$과 $z \in L$에서는 $h_B(L)$이 허수축이고 $h_B(z) = i$인 $B$를 잡고 $h_B^{-1}$로 되돌리면, 두 반직선은 $B^{-1}[1 : 0]$과 $B^{-1}\jmath(0)$으로 가고, 이 둘은 직선 (6)의 (i)에 의해 $L$의 두 이상점이다. 반직선 하나가 서로 다른 두 이상점 $P$, $Q$로 갈 수는 없다. $P$와 $Q$를 하나씩 원소로 갖는 서로소인 열린집합 $U$, $U'$이 있고([[open-ball]]의 (9)), 반직선에는 시작점에서 얼마든지 먼 점이 있어 그 점 $u$에서 $\jmath(u) \in U \cap U'$이 되어 버리기 때문이다.

**5의 증명.** $z$에서 시작하고 $w$를 원소로 갖는 쌍곡 반직선은 $z$, $w$를 지나는 쌍곡 직선 $L$의 것이다. (4)에 의해 $z$에서 시작하는 $L$의 두 반직선 가운데 정확히 하나가 $w$를 원소로 갖는다. $\sigma(0) = z$, $\sigma(d) = w$($d > 0$)로 매개하면 (2)의 (i)에 의해 $[z, w]_{\mathfrak{H}}$를 포함한다. $z$에서 시작하여 $P$로 가는 반직선이 쌍곡 직선 $L$의 것이면 (4)에 의해 $P$는 $L$의 이상점이다. 직선 (5)의 (iii)에 의해 그런 $L$은 정확히 하나이고, (4)에 의해 $L$의 두 반직선 가운데 정확히 하나가 $P$로 간다.

**6의 증명.** $f([z, w]_{\mathfrak{H}}) \subseteq [f(z), f(w)]_{\mathfrak{H}}$는 정의에서 곧바로 나온다. $v \in [f(z), f(w)]_{\mathfrak{H}}$이고 $s = d_{\mathfrak{H}}(f(z), v)$이면 (3)에 의해 $d_{\mathfrak{H}}(z, u) = s$인 $u \in [z, w]_{\mathfrak{H}}$가 있다. $f(u)$와 $v$는 모두 $[f(z), f(w)]_{\mathfrak{H}}$의 점이고 $f(z)$에서의 거리가 $s$이므로 (3)의 유일성에 의해 $f(u) = v$이다. $\sigma$가 $L$의 거리 매개이면 $f \circ \sigma$는 (1)의 (iii)의 조건을 만족하므로 $f(L)$은 쌍곡 직선이고 $f \circ \sigma$는 그 거리 매개이다. 반직선에 관한 말도 나온다. $h_A(R)$이 $AP$로 가는 것은 (4)의 증명에서 보였다. $\operatorname{ref}_0$에 대해서는, $u \in \mathfrak{H}$와 실수 $s$, $t$에서
$$
\begin{aligned}
&d_{\mathbb{P}}\bigl(\jmath(-\overline{u}), [-s : t]\bigr) \\
&\quad = d_{\mathbb{P}}\bigl(\jmath(u), [s : t]\bigr)
\end{aligned}
$$
이다. 확장된 복소평면의 거리의 정의에서 두 분모가 같고, 분자는 $|-\overline{u}t + s| = |ut - s|$로 같기 때문이다. $\mathbb{P}^1(\mathbb{C})$의 열린집합은 이 거리의 공으로 정해지므로 $R$이 $[s : t]$로 가면 $\operatorname{ref}_0(R)$은 $[-s : t]$로 간다.
:::

## 예시와 반례

:::example[허수축 위의 쌍곡 중점]
$2i$와 $18i$의 쌍곡 거리는 $\ln 9$이고 쌍곡 중점은 $6i$입니다. $d_{\mathfrak{H}}(2i, 6i) = \ln 3 = d_{\mathfrak{H}}(6i, 18i)$이기 때문입니다. 유클리드 중점 $10i$가 아니라 높이의 기하평균이 중점입니다. $h(z) = -1/z$로 옮기면 $\tfrac{1}{2}i$와 $\tfrac{1}{18}i$의 쌍곡 중점은 $\tfrac{1}{6}i$입니다.
:::

:::example[한 점에서 세 이상점으로 가는 반직선]
$i$에서 $[1 : 0]$으로 가는 쌍곡 반직선은 $\{it : 1 \le t\}$이고 $\jmath(0)$으로 가는 것은 $\{it : 0 < t \le 1\}$입니다. $\jmath(1)$로 가는 것은 $i$를 지나고 $\jmath(1)$을 이상점으로 갖는 쌍곡 직선을 찾으면 됩니다. 그 직선은 $\{z \in \mathfrak{H} : |z| = 1\}$이고, 반직선은 그 가운데 $0 \le \operatorname{Re} z$인 부분입니다. 이 직선의 다른 이상점은 $\jmath(-1)$입니다.
:::

:::counterexample[두 점에서 같은 거리에 있는 점은 중점이 아닐 수 있다]
$i$는 $1 + i$와 $-1 + i$에서 같은 거리 $2\operatorname{arsinh}\tfrac{1}{2} \approx 0.9624$에 있습니다. 그러나 $d_{\mathfrak{H}}(1 + i, -1 + i) = 2\operatorname{arsinh} 1 \approx 1.7627$은 그 두 배보다 작으므로 $i$는 쌍곡 중점이 아닙니다. 두 점의 쌍곡 중점은 $\sqrt{2}\,i$입니다. (3)의 식에는 거리가 같다는 것뿐 아니라 그 값이 절반이라는 것도 들어 있습니다.
:::

:::counterexample[거리를 보존하지 않는 전단사는 쌍곡 선분을 보존하지 않을 수 있다]
$x + iy$를 $x + 2iy$로 보내는 함수 $f$는 $\mathfrak{H}$의 전단사이고 연속입니다. $z = 1 + i$, $w = -1 + i$의 쌍곡 중점 $\sqrt{2}\,i$는 $2\sqrt{2}\,i$로 갑니다. $f(z) = 1 + 2i$와 $f(w) = -1 + 2i$를 지나는 쌍곡 직선은 $|z| = \sqrt{5}$이고, $2\sqrt{2} \ne \sqrt{5}$이므로 $f([z, w]_{\mathfrak{H}})$는 $[f(z), f(w)]_{\mathfrak{H}}$가 아닙니다.
:::

## 확인 질문

:::check[$z \ne w$일 때 $[z, w]_{\mathfrak{H}}$를 포함하는 쌍곡 직선은 몇 개인가?]
하나입니다. $z$와 $w$를 원소로 갖는 쌍곡 직선은 하나이고, (2)의 (i)에 의해 그 직선이 선분을 포함합니다. $z = w$이면 선분은 한 점이고 그 점을 지나는 쌍곡 직선은 여럿입니다.
:::

:::check[쌍곡 선분을 넷으로 똑같이 나누는 점은 어떻게 정해지는가?]
$d = d_{\mathfrak{H}}(z, w)$라 하고 (3)에서 $s = \tfrac{d}{4}$, $\tfrac{d}{2}$, $\tfrac{3d}{4}$로 두면 점이 하나씩 정해집니다. (2)의 (i)에 의해 이웃한 점 사이의 거리는 모두 $\tfrac{d}{4}$입니다.
:::
