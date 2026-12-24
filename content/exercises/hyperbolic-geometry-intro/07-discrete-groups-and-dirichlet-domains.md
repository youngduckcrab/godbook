---
written_by: Claude
status: reviewed
sources:
  - ref: martelli-geometric-topology
    loc: "3.1.5 Congruence subgroups, Proposition 3.1.13, p.77"
added: 2026-12-24
---

:::exercise[네 군이 이산적으로 작용하는지 정하기]
다음은 저마다 두 쌍곡 등거리사상이 생성하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이다. $\mathfrak{H}$의 점 $z$에서의 값으로 적었다.

- (가) $z + 1$과 $-\overline{z}$
- (나) $2z$와 $3z$
- (다) $z + 1$과 $2z$
- (라) $-\dfrac{1}{z}$과 $-\dfrac{4}{z}$

1. $\mathfrak{H}$에 이산적으로 작용하는 군을 모두 골라라.
2. 이산적으로 작용하는 군마다, 안정자가 자명하지 않은 점을 모두 구하라.
:::

:::solution
**(1)** [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (1)에 의해 점 $i$ 하나에서만 확인하면 된다. 거리는 [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)로 셈한다.

(가) $z + n$과 $-\overline{z} + n$($n$은 정수) 꼴의 함수 전체는 합성과 역함수에 대해 닫혀 있고, 모두 두 생성원으로 만들어진다. 그러므로 이것이 군 전체이다. 둘 다 $i$를 $n + i$로 보내고 $\cosh d_{\mathfrak{H}}(i, n + i) = 1 + \tfrac{n^2}{2}$이므로, 거리가 $r$ 이하인 $n$은 유한 개이다. 이산적으로 작용한다.

(나) 군은 $2^m3^nz$($m$, $n$은 정수) 전체이다. $0$ 이상인 정수 $n$마다 $1 \le 2^m3^n < 2$인 정수 $m$이 있다([[archimedean-property|아르키메데스 성질]]의 (4)를 $\tfrac{n\ln 3}{\ln 2}$에 쓴다). 이 원소는 $i$를 거리 $\ln(2^m3^n) < \ln 2$만큼 옮긴다. $2^m3^n = 2^{m'}3^{n'}$이면 $n = n'$이므로 이런 원소는 무한히 많다. 이산적으로 작용하지 않는다.

(다) $f(z) = z + 1$, $g(z) = 2z$라 하면 $0$ 이상인 정수 $n$에서 $(g^{-n}fg^n)(z) = z + 2^{-n}$이다. 이 원소들은 서로 다르고 $\cosh d_{\mathfrak{H}}(i, i + 2^{-n}) = 1 + \tfrac{1}{2 \cdot 4^n} \le \tfrac{3}{2}$이다. 이산적으로 작용하지 않는다.

(라) 앞의 것 다음에 뒤의 것을 하면 $4z$이다. $4^nz$와 $-\tfrac{4^n}{z}$($n$은 정수) 꼴의 함수 전체는 합성과 역함수에 대해 닫혀 있고, $-\tfrac{4^n}{z}$은 $-\tfrac{1}{z}$ 다음에 $4^nz$를 한 것이므로 이것이 군 전체이다. 둘 다 $i$를 $4^ni$로 보내고 그 거리는 $|n|\ln 4$이므로 이산적으로 작용한다.

이산적으로 작용하는 것은 (가)와 (라)이다.

**(2)** (가)에서 $n \ne 0$이면 $z + n$은 고정점을 갖지 않는다. $-\overline{z} + n = z$인 것은 $2\operatorname{Re} z = n$일 때이다. 따라서 구하는 점은 $2\operatorname{Re} z$가 정수인 점이고, 그 안정자는 원소가 둘이다.

(라)에서 $n \ne 0$이면 $4^nz$는 고정점을 갖지 않는다. $-\tfrac{4^n}{z} = z$인 것은 $z^2 = -4^n$일 때이므로 구하는 점은 정수 $n$마다 $2^ni$이고, 그 안정자는 원소가 둘이다.
:::

:::exercise[거울을 하나 더한 군의 디리클레 영역]
$\mu > 1$인 실수 $\mu$에 대하여 $\Gamma$를 $\mu^nz$와 $-\mu^n\overline{z}$($n$은 정수) 꼴의 함수 전체의 집합이라 하고, $p$를 $|p| = 1$이고 $\operatorname{Re} p > 0$인 $\mathfrak{H}$의 점이라 하자.

1. $\Gamma$가 $\mathfrak{H}$에 이산적으로 작용하는 군이고 $\Gamma_p = \{1\}$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Vor}_\Gamma(p) = \Bigl\{z \in \mathfrak{H} : \\
   &\quad 0 \le \operatorname{Re} z, \\
   &\quad \frac{1}{\sqrt{\mu}} \le |z| \le \sqrt{\mu}\Bigr\}
   \end{aligned}
   $$
3. $D = \operatorname{Vor}_\Gamma(p)$라 할 때 $\gamma D \cap D \ne \emptyset$인 $\gamma \in \Gamma$를 모두 구하고, 저마다 교집합을 구하라. 이 가운데 둘만으로 $\Gamma$가 생성됨을 보여라.
:::

:::solution
**(1)** 두 꼴의 함수 전체는 합성과 역함수에 대해 닫혀 있으므로 $\Gamma$는 부분군이다. 둘 다 $i$를 거리 $|n|\ln\mu$만큼 옮기므로 [[discrete-group-of-hyperbolic-isometries|이산적으로 작용하는 등거리사상의 군]]의 (1)에 의해 이산적으로 작용한다. $\mu^np = p$이면 $n = 0$이고, $-\mu^n\overline{p}$는 실수부가 음수이므로 $p$가 아니다.

**(2)** $\Gamma_0$을 $\mu^nz$ 꼴의 원소 전체라 하면 [[dirichlet-domain-examples|디리클레 영역의 예]]의 (3)에 의해
$$
\begin{aligned}
&\operatorname{Vor}_{\Gamma_0}(p) = \Bigl\{z \in \mathfrak{H} : \\
&\quad \frac{1}{\sqrt{\mu}} \le |z| \le \sqrt{\mu}\Bigr\}
\end{aligned}
$$
이다. $w \in \mathfrak{H}$이고 $\operatorname{Re} w > 0$이면
$$
\begin{aligned}
&|z + \overline{w}|^2 - |z - w|^2 \\
&\quad = 4\operatorname{Re} z\operatorname{Re} w
\end{aligned}
$$
이므로, 상반평면의 쌍곡 거리의 (1)에 의해 $d_{\mathfrak{H}}(z, w) \le d_{\mathfrak{H}}(z, -\overline{w})$인 것은 정확히 $\operatorname{Re} z \ge 0$일 때이다.

$z \in \operatorname{Vor}_\Gamma(p)$이면 $w = p$로 두어 $\operatorname{Re} z \ge 0$을 얻고, $\Gamma_0 \subseteq \Gamma$이므로 $z \in \operatorname{Vor}_{\Gamma_0}(p)$이다. 거꾸로 $z$가 두 조건을 만족하면 $w = \mu^np$로 두어
$$
\begin{aligned}
d_{\mathfrak{H}}(z, p) &\le d_{\mathfrak{H}}(z, \mu^np) \\
&\le d_{\mathfrak{H}}(z, -\mu^n\overline{p})
\end{aligned}
$$
를 얻으므로 $z \in \operatorname{Vor}_\Gamma(p)$이다.

**(3)** $\mu^nz$에 의한 $D$의 상은 $0 \le \operatorname{Re} z$, $\mu^{n-1/2} \le |z| \le \mu^{n+1/2}$인 점의 집합이고, $-\mu^n\overline{z}$에 의한 상은 여기서 $0 \le \operatorname{Re} z$를 $\operatorname{Re} z \le 0$으로 바꾼 것이다. $|n| \ge 2$이면 $D$와 만나지 않는다. 남는 여섯은 다음과 같다.

- $z$: 교집합은 $D$이다.
- $\mu z$와 $\mu^{-1}z$: 차례로 $D$의 점 가운데 $|z| = \sqrt{\mu}$인 것과 $|z| = \tfrac{1}{\sqrt{\mu}}$인 것의 집합이다.
- $-\overline{z}$: 쌍곡 선분 $\bigl[\tfrac{i}{\sqrt{\mu}}, i\sqrt{\mu}\bigr]_{\mathfrak{H}}$이다.
- $-\mu\overline{z}$와 $-\mu^{-1}\overline{z}$: 차례로 $\{i\sqrt{\mu}\}$와 $\bigl\{\tfrac{i}{\sqrt{\mu}}\bigr\}$이다.

이 여섯이 $\Gamma$를 생성한다는 것은 [[dirichlet-domain-generates-the-group|디리클레 영역과 생성원]]의 (1)이 말하는 대로이다. 실제로는 $\mu z$와 $-\overline{z}$면 된다. 앞의 것의 거듭제곱이 $\mu^nz$이고, $-\overline{z}$ 다음에 $\mu^nz$를 하면 $-\mu^n\overline{z}$이기 때문이다.
:::

:::exercise[한 축을 함께 갖는 원소]
$\Gamma$가 $\mathfrak{H}$에 이산적으로 작용하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이고 $K$가 쌍곡 직선이며 $\sigma$가 $K$의 거리 매개라 하자. 실수 $s$에 대하여 $g_s$를 모든 실수 $t$에서 $g_s(\sigma(t)) = \sigma(t + s)$인 $h_A$ 꼴의 등거리사상이라 한다([[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (7)).

1. $\{s \in \mathbb{R} : g_s \in \Gamma\}$가 $\{0\}$이거나, 어떤 양의 실수 $l$의 정수배 전체임을 보여라.
2. $f$, $g \in \Gamma$가 축이 같은 쌍곡형 등거리사상이면 $f^m = g^n$이고 $0$이 아닌 정수 $m$, $n$이 있음을 보여라.
3. (2)에서 $\Gamma$가 이산적으로 작용한다는 가정을 뺄 수 없음을 보여라.
4. $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이라 하자. $SL_2(\mathbb{Z})$의 행렬 $B$ 가운데 $h_B$가 $h_A$의 두 이상점을 모두 고정하는 것은 정확히 $\pm A^n$($n$은 정수)임을 보여라. 여기서 $h_A$의 두 이상점은 $h_A$가 고정하는 두 이상점이다.
:::

:::solution
**(1)** 이 집합을 $U$라 하자. $g_sg_{s'} = g_{s+s'}$이고 $g_0 = 1$이므로 $U$는 $0$을 원소로 갖고 합과 차에 대해 닫혀 있다. $d_{\mathfrak{H}}(\sigma(0), g_s(\sigma(0))) = |s|$이고 $s$가 다르면 $g_s$도 다르므로, $\Gamma$가 이산적으로 작용한다는 가정에 의해 모든 $r \ge 0$에서 $|s| \le r$인 $s \in U$는 유한 개이다.

$U \ne \{0\}$이면 $U$에 양수가 있고, 그 양수 $r$ 이하인 $U$의 양수는 유한 개이므로 $U$의 가장 작은 양수 $l$이 있다. $l$의 정수배는 모두 $U$에 든다. $s \in U$이면 $nl \le s < (n + 1)l$인 정수 $n$이 있고([[archimedean-property|아르키메데스 성질]]의 (4)), $s - nl$은 $U$의 원소이면서 $0$ 이상 $l$ 미만이므로 $0$이다.

**(2)** 공통의 축을 $K$라 하자. $f$와 $g$는 $K$의 두 이상점을 모두 고정하는 $h_A$ 꼴이므로 축과 이동 길이의 (7)에 의해 $f = g_s$, $g = g_{s'}$이고, $1$이 아니므로 $s$, $s'$은 $0$이 아니다. (1)에 의해 $s = nl$, $s' = ml$인 $0$이 아닌 정수 $n$, $m$이 있고
$$
f^m = g_{mnl} = g^n
$$
이다.

**(3)** $f(z) = 2z$, $g(z) = 3z$는 허수축을 축으로 갖는 쌍곡형 등거리사상이다. $f^m = g^n$이면 $2^m = 3^n$이고 이것은 $m = n = 0$일 때뿐이다. 두 원소가 생성하는 군은 (2)에 의해 이산적으로 작용하지 않는다.

**(4)** $\Gamma = \{h_B : B \in SL_2(\mathbb{Z})\}$는 이산적으로 작용한다([[discrete-subgroups-of-sl2r|SL₂(ℝ) 의 이산 부분군]]의 (3), (4)). $\operatorname{tr} A = 3$이므로 $h_A$는 쌍곡형이고 이동 길이는 $2\operatorname{arcosh}\tfrac{3}{2}$이다(축과 이동 길이의 (1)). $h_A$의 축을 $K$로 두고 (1)의 집합을 $U$라 하자.

$s \in U$, $s \ne 0$이고 $g_s = h_B$, $B \in SL_2(\mathbb{Z})$이면 $|\operatorname{tr} B| = 2\cosh\tfrac{s}{2} > 2$이고 $\operatorname{tr} B$는 정수이므로 $|\operatorname{tr} B| \ge 3$이다. 따라서 $|s| \ge 2\operatorname{arcosh}\tfrac{3}{2}$이고, 등호는 $h_A$에서 성립한다. 곧 (1)의 $l$은 $2\operatorname{arcosh}\tfrac{3}{2}$이고 $h_A$는 $g_l$이거나 $g_{-l}$이다.

$h_B$가 두 이상점을 고정하면 $h_B = g_s$이고 $s \in U$이므로 $s$는 $l$의 정수배이다. 그러므로 $h_B = h_A^n = h_{A^n}$인 정수 $n$이 있고, $B = A^n$이거나 $B = -A^n$이다(이산 부분군의 (2)). 거꾸로 이런 행렬은 모두 두 이상점을 고정한다. 두 이상점은 $x = \tfrac{2x + 1}{x + 1}$, 곧 $x^2 - x - 1 = 0$의 근에서 얻은 $\jmath\bigl(\tfrac{1 + \sqrt{5}}{2}\bigr)$와 $\jmath\bigl(\tfrac{1 - \sqrt{5}}{2}\bigr)$이다.
:::

:::exercise[궤도의 간격과 조각의 넓이]
$\Gamma \ne \{1\}$이 $\mathfrak{H}$에 이산적으로 작용하는 $\operatorname{Isom}(\mathfrak{H})$의 부분군이고 $\Gamma_p = \{1\}$이라 하자.

1. $1$이 아닌 $\gamma \in \Gamma$에 대한 $d_{\mathfrak{H}}(p, \gamma(p))$ 가운데 가장 작은 것 $\delta$가 있고, 중심이 $p$이고 반지름이 $\dfrac{\delta}{2}$인 닫힌 쌍곡 원판이 $\operatorname{Vor}_\Gamma(p)$에 포함됨을 보여라.
2. $X$가 쌍곡 넓이를 갖는 $\Gamma$-조각이면 다음이 성립하고, $\operatorname{Vor}_\Gamma(p)$가 콤팩트가 아니면 등호는 성립하지 않음을 보여라.
   $$
   2\pi\Bigl(\cosh\frac{\delta}{2} - 1\Bigr) \le \operatorname{area}_{\mathfrak{H}}(X)
   $$
3. $\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$이면 $\cosh\delta < \dfrac{31}{18}$임을 보여라.
4. $z + n$($n$은 정수) 꼴의 함수 전체의 군에서는 $p$를 바꿀 때 $\delta$가 위로 유계가 아님을 보여라.
:::

:::solution
**(1)** $1$이 아닌 $\gamma_0 \in \Gamma$를 하나 잡고 $r = d_{\mathfrak{H}}(p, \gamma_0(p))$라 하자. $d_{\mathfrak{H}}(p, \gamma(p)) \le r$인 $\gamma$는 유한 개이므로 그 가운데 $1$이 아닌 것에서 최솟값 $\delta$가 있고, 이것이 전체의 최솟값이다. $\Gamma_p = \{1\}$이므로 $\delta > 0$이다. $d_{\mathfrak{H}}(z, p) \le \tfrac{\delta}{2}$이고 $\gamma \ne 1$이면
$$
\begin{aligned}
d_{\mathfrak{H}}(z, \gamma(p)) &\ge d_{\mathfrak{H}}(p, \gamma(p)) - d_{\mathfrak{H}}(z, p) \\
&\ge \delta - \frac{\delta}{2} \ge d_{\mathfrak{H}}(z, p)
\end{aligned}
$$
이므로 $z \in \operatorname{Vor}_\Gamma(p)$이다.

**(2)** $D = \operatorname{Vor}_\Gamma(p)$, (1)의 원판을 $B$라 하자. [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (1)의 (i)과 (2)의 (ii)에 의해 $D$는 쌍곡 넓이를 갖고 그 값은 $\operatorname{area}_{\mathfrak{H}}(X)$이다. $B \subseteq D$이고 $B$의 넓이는 $2\pi\bigl(\cosh\tfrac{\delta}{2} - 1\bigr)$이므로([[area-and-circumference-of-a-hyperbolic-circle|쌍곡원판의 넓이와 둘레]]의 (1)) 부등식을 얻는다.

$D$가 콤팩트가 아니면 $D \ne B$이다. $B$에 들지 않는 $D$의 점 $z$를 잡자. $B$는 닫힌집합이고 $D$는 그 내부의 폐포이므로([[dirichlet-domain|디리클레 영역]]의 (3)), $B$와 만나지 않으면서 $z$에 가까운 $D$의 내부의 점이 있다. 그 점을 중심으로 하는 작은 닫힌 쌍곡 원판은 $D$에 포함되고 $B$와 만나지 않으며 넓이가 양수이다. 따라서 $D$의 넓이는 $B$의 넓이보다 크다.

**(3)** $\mathbf{F} = \operatorname{Vor}_\Gamma(2i)$이고([[dirichlet-domain-examples|디리클레 영역의 예]]의 (1)) 콤팩트가 아니다. 콤팩트인지는 점을 잡는 방법과 무관하므로([[dirichlet-domain-generates-the-group|디리클레 영역과 생성원]]의 (2)) $\operatorname{Vor}_\Gamma(p)$도 콤팩트가 아니다. $\mathbf{F}$의 넓이는 $\tfrac{\pi}{3}$이므로([[area-of-the-fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역의 넓이]]의 (3)) (2)에 의해 $\cosh\tfrac{\delta}{2} < 1 + \tfrac{1}{6} = \tfrac{7}{6}$이고
$$
\begin{aligned}
\cosh\delta &= 2\Bigl(\cosh\frac{\delta}{2}\Bigr)^2 - 1 \\
&< \frac{49}{18} - 1 = \frac{31}{18}
\end{aligned}
$$
이다.

**(4)** $y = \operatorname{Im} p$라 하면 $\sinh\tfrac{1}{2}d_{\mathfrak{H}}(p, p + n) = \tfrac{|n|}{2y}$이므로([[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (2)) $\delta = 2\operatorname{arsinh}\tfrac{1}{2y}$이다. $y$를 $0$에 가깝게 잡으면 이 값은 어떤 수보다도 커진다. 이 군의 디리클레 영역은 쌍곡 넓이를 갖지 않으므로(디리클레 영역의 예의 (2)) 같은 군의 두 조각의 (2)의 (ii)에 의해 쌍곡 넓이를 갖는 조각이 하나도 없고, (2)와 어긋나지 않는다.
:::

:::exercise[성분의 제곱의 합이 유계인 정수 행렬의 개수]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$이고 $\mathbf{F}_2 = \{z \in \mathbf{F} : \operatorname{Im} z \le 2\}$라 하자. $\rho = \operatorname{arcosh}\dfrac{21}{16}$으로 둔다.

1. $\mathbf{F}_2$가 중심이 $i$이고 반지름이 $\rho$인 닫힌 쌍곡 원판에 포함됨을 보여라.
2. 실수 $r \ge 0$에 대하여 $d_{\mathfrak{H}}(i, \gamma(i)) \le r$인 $\gamma \in \Gamma$의 개수를 $N(r)$라 하자. 다음을 보여라.
   $$
   \begin{aligned}
   &N(r)\Bigl(\frac{\pi}{3} - \frac{1}{2}\Bigr) \\
   &\quad \le 2\pi\bigl(\cosh(r + \rho) - 1\bigr)
   \end{aligned}
   $$
3. $X$가 양의 실수일 때, $a^2 + b^2 + c^2 + d^2 \le X$인 $SL_2(\mathbb{Z})$의 행렬 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$의 개수는 $27X$ 이하임을 보여라.
:::

:::solution
**(1)** $z = x + yi \in \mathbf{F}_2$이면 $|x| \le \tfrac{1}{2}$이고 $\tfrac{\sqrt{3}}{2} \le y \le 2$이다([[fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역]]의 (1)). [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(i, z) &= \frac{x^2 + y^2 + 1}{2y} \\
&\le \frac{y^2 + 5/4}{2y}
\end{aligned}
$$
이다. 이것이 $\tfrac{21}{16}$ 이하인 것은 $8y^2 - 21y + 10 \le 0$, 곧 $(8y - 5)(y - 2) \le 0$과 같고, $\tfrac{5}{8} < \tfrac{\sqrt{3}}{2} \le y \le 2$이므로 성립한다.

**(2)** $d_{\mathfrak{H}}(i, \gamma(i)) \le r$이면 (1)에 의해 $\gamma\mathbf{F}_2$의 점은 $i$에서 거리가 $r + \rho$ 이하이다. $\mathbf{F} = \operatorname{Vor}_\Gamma(2i)$이므로([[dirichlet-domain-examples|디리클레 영역의 예]]의 (1)) 서로 다른 $\gamma$, $\gamma'$에서 $\gamma\mathbf{F}_2 \cap \gamma'\mathbf{F}_2$의 쌍곡 넓이는 $0$이다([[dirichlet-domain|디리클레 영역]]의 (6)). 또 $\mathbf{F}_2$의 넓이는 $\tfrac{\pi}{3} - \tfrac{1}{2}$이고([[area-of-the-fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역의 넓이]]의 (2), (3)) $\gamma\mathbf{F}_2$의 넓이도 같다. [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)에 의해 이런 $\gamma\mathbf{F}_2$ $N(r)$개의 합집합의 넓이는 왼쪽 값이고, 이 합집합은 넓이가 $2\pi(\cosh(r + \rho) - 1)$인 원판에 포함된다.

**(3)** $X < 2$이면 이런 행렬이 없다([[discrete-subgroups-of-sl2r|SL₂(ℝ) 의 이산 부분군]]의 (1)). $X \ge 2$이면 $X = 2\cosh r$인 $r \ge 0$이 있다. 같은 항목의 (1)과 (2)에 의해 조건을 만족하는 행렬은 $d_{\mathfrak{H}}(i, h_A(i)) \le r$인 것이고, 두 행렬 $A$, $-A$가 $\Gamma$의 한 원소를 주므로 개수는 $2N(r)$이다.

$\sinh\rho = \tfrac{\sqrt{185}}{16}$이므로 $\exp(\rho) = \tfrac{21 + \sqrt{185}}{16}$이고, $\sqrt{185} < 14.2$이므로 $\exp(\rho) < 2.2$이다. $\sinh r \le \cosh r$에서 $\cosh(r + \rho) \le \exp(\rho)\cosh r$이므로
$$
\cosh(r + \rho) - 1 < 1.1X
$$
이다. 또 $\pi > 3$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3))
$$
\begin{aligned}
\frac{2\pi}{\pi/3 - 1/2} &= \frac{1}{1/6 - 1/(4\pi)} \\
&< \frac{1}{1/6 - 1/12} = 12
\end{aligned}
$$
이다. 따라서 $2N(r) \le 24 \cdot 1.1X = 26.4X \le 27X$이다. 방정식 $ad - bc = 1$을 풀지 않고, 겹치지 않는 조각의 넓이만으로 개수를 어림하였다.
:::

:::exercise[안정자가 모두 자명한 부분군의 지표]
$\Gamma = \{h_A : A \in SL_2(\mathbb{Z})\}$라 하자.

1. $\Delta$가 $\Gamma$의 지표가 유한한 부분군이고 모든 $z \in \mathfrak{H}$에서 $\Delta_z = \{1\}$이면, $[\Gamma : \Delta]$는 $6$의 배수이고 $\Delta$-조각의 쌍곡 넓이는 $2\pi$의 배수임을 보여라.
2. $\Delta$가, $a$와 $d$는 홀수이고 $b$와 $c$는 짝수인 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$가 주는 $h_A$ 전체이면, $\Delta$는 (1)의 가정을 만족하고 $[\Gamma : \Delta] = 6$임을 보여라.
3. $c$가 짝수인 $A$가 주는 $h_A$ 전체의 군 $\Delta'$은 $\Gamma$에서 지표가 $3$이다. $\Delta'_z \ne \{1\}$인 점 $z$가 있어야 하는 까닭을 (1)로 설명하고, 그런 점을 하나 찾아라.
:::

:::solution
**(1)** $z$를 $-1/z$로 보내는 원소 $g_2$는 위수가 $2$이고, $-1/(z + 1)$로 보내는 원소 $g_3$은 위수가 $3$이다. $g_3^2(z) = -\tfrac{z + 1}{z}$이고 $g_3^3 = 1$이다. 둘 다 $\mathfrak{H}$에 고정점을 갖는다. 앞의 것은 $i$, 뒤의 것은 $z^2 + z + 1 = 0$의 근 $\tfrac{-1 + \sqrt{3}\,i}{2}$이다.

$m$이 $2$이거나 $3$일 때 원소가 $m$개인 군 $\langle \{g_m\} \rangle$은 유한집합 $\Gamma/\Delta$에 왼쪽 곱으로 작용한다([[group-action-examples|군의 작용의 예]]의 (5)). $g \ne 1$이 이 군의 원소이고 $g\gamma\Delta = \gamma\Delta$라 하자. $\gamma^{-1}g\gamma \in \Delta$이고, $g$가 고정하는 점을 $x$라 하면 이 원소는 $\gamma^{-1}(x)$를 고정하며 $1$이 아니므로 가정과 어긋난다. 따라서 이 작용의 안정자는 모두 자명하고, 모든 궤도의 원소는 $m$개이다([[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)). 궤도는 $\Gamma/\Delta$의 분할이므로 $m$은 $[\Gamma : \Delta]$를 나눈다([[class-equation|류 방정식]]의 (1)). $2$와 $3$이 모두 나누므로 지표는 $6$의 배수이다.

$\mathbf{F}$는 넓이가 $\tfrac{\pi}{3}$인 $\Gamma$-조각이므로 [[areas-of-tiles-of-a-discrete-group|같은 군의 두 조각은 넓이가 같다]]의 (3)의 (i)에 의해 $\Delta$-조각의 넓이는 $\tfrac{\pi}{3}[\Gamma : \Delta]$이고, 이것은 $2\pi$의 배수이다.

**(2)** 조건은 $A$의 성분의 홀짝이 $I_2$의 것과 자리마다 같다는 것이다. 곱의 성분의 홀짝은 두 행렬의 성분의 홀짝만으로 정해지므로, 이런 행렬 전체는 곱과 역행렬에 대해 닫혀 있고 $-I_2$를 원소로 갖는다. $\Delta$는 부분군이다. $h_A\Delta = h_B\Delta$인 것은 $A^{-1}B$가 이 조건을 만족할 때이고, 이것은 $A$와 $B$의 성분의 홀짝이 자리마다 같다는 것과 같다.

행렬식이 $1$이면 $ad$와 $bc$ 가운데 정확히 하나가 홀수이다. $ad$가 홀수이고 $bc$가 짝수인 홀짝은 $3$가지, $ad$가 짝수이고 $bc$가 홀수인 홀짝도 $3$가지이다. 따라서 지표는 유한하고 $6$ 이하이다.

$A$가 조건을 만족하고 $h_A \ne 1$이 $\mathfrak{H}$의 점을 고정한다고 하자. $|\operatorname{tr} A| < 2$이고([[classification-of-hyperbolic-isometries|대각합과 고정점에 의한 분류]]의 (1)) $a + d$는 짝수이므로 $d = -a$이다. 그러면 $-a^2 - bc = 1$이고, $a$는 홀수여서 $a^2$을 $4$로 나눈 나머지는 $1$이며 $bc$는 $4$의 배수이므로, $a^2 + bc = -1$의 왼쪽을 $4$로 나눈 나머지는 $1$, 오른쪽은 $3$이 되어 어긋난다. 그러므로 $\Delta$의 안정자는 모두 자명하고, (1)에 의해 지표는 $6$의 배수이다. $6$ 이하인 자연수이므로 지표는 $6$이다. 여섯 가지 홀짝을 주는 행렬을 하나하나 찾지 않아도 된다.

**(3)** 지표 $3$은 $6$의 배수가 아니므로 (1)에 의해 이런 점이 있다. $c = 2$이고 대각합이 $0$인 $A = \begin{pmatrix} 1 & -1 \\ 2 & -1 \end{pmatrix}$을 보면 $\det A = 1$이고, $h_A(z) = z$는 $2z^2 - 2z + 1 = 0$과 같다. 따라서 $z = \tfrac{1 + i}{2}$가 그런 점이다.
:::
