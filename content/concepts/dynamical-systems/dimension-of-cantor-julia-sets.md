---
title: c 의 절댓값이 클 때 줄리아 집합의 차원
title_en: The Dimension of Julia Sets for Large |c|
aliases: [완전 비연결인 줄리아 집합의 차원, dimension of Julia sets of quadratic polynomials]
kind: theorem
field: dynamical-systems
msc: ["37F35", "28A80", "37F10"]
level: undergrad
summary: "|c| 가 약 2.37 보다 크면 z²+c 의 두 역가지가 보통 거리로도 원판을 줄이는 사상이 되고, 줄리아 집합은 조각들이 떨어져 있는 그 끌개이다. 거리를 줄이는 비를 위아래로 눌러 줄리아 집합의 차원의 상한과 하한을 구하고, |c| 가 커지면 차원이 ln|c| 에 반비례하며 0 으로 간다는 것을 증명한다."
requires: [filled-julia-set, julia-set, mandelbrot-set, cantor-julia-sets, bi-lipschitz-iterated-function-systems, open-set-condition, similarity-exponent, strongly-separated-attractors, iterated-function-system, attractor-of-an-iterated-function-system, hausdorff-dimension, hausdorff-measure, box-dimension, holomorphic-logarithm-and-roots, simply-connected-regions-examples, primitive-and-path-integral, length-of-path-and-ml-inequality, path-in-the-complex-plane, complex-derivative, complex-plane-as-metric-space, modulus-of-complex-number, compact-subsets-of-complex-plane, compact-metric-space-is-complete, natural-logarithm]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "§17, 17.3 Theorem 의 마지막 문장 (PDF p.87, 절 안의 쪽 17-2)"
    checked: original
    note: "출처는 임계점이 채워진 줄리아 집합 밖에 있으면 줄리아 집합의 연결 성분이 비가산 개라고 한다. 이 항목은 z²+c 에서 |c| 가 큰 경우에 그 집합의 크기를 잰다. 차원에 관한 (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: milnor-one-complex-variable
    loc: "§3, Problem 3-5 (PDF p.21, 절 안의 쪽 3-6)"
    checked: original
    note: "예시 '$c = -6$의 줄리아 집합의 차원'의 집합이 이 문제의 집합이다. 문제는 그 집합이 [−3, −√3] 과 [√3, 3] 의 합집합에 든다는 것을 보이라고 하고 차원은 묻지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 줄리아 집합 $\mathrm{J}_c$는 [[julia-set|줄리아 집합]], $\operatorname{Mand}$는 [[mandelbrot-set|망델브로 집합]]의 것이다. 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$, $\mathbb{C}$의 거리는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이다. 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이고, $\mathbb{C}$의 부분집합의 아래·위 상자 차원은 [[open-set-condition|열린집합 조건]]에서 정한 것이다. $c$는 복소수이고
$$
R = \frac{1 + \sqrt{1 + 4|c|}}{2}
$$
로 둔다. $R^2 = R + |c|$이다.

1. (두 역가지) $|c| > 2$라 하자. 그러면 $R < |c|$이고 $c \notin \operatorname{Mand}$이다. 정칙함수 $g : B(0, |c|) \to \mathbb{C}$가 있어 모든 $w \in B(0, |c|)$에서 $g(w)^2 = w - c$이다. 이런 $g$에 대하여 $g$와 $-g$는 $C(0, R)$를 $C(0, R)$ 안으로 보내고, 모든 $w, w' \in C(0, R)$에서
   $$
   \begin{aligned}
   \frac{|w - w'|}{2R} &\le |g(w) - g(w')| \\
   &\le \frac{|w - w'|}{2\sqrt{|c| - R}}
   \end{aligned}
   $$
   이다.
2. (**차원의 어림**) $|c| > \dfrac54 + \dfrac{\sqrt5}{2}$이면 $2\sqrt{|c| - R} > 1$이다. 이때 (1)의 $g$와 $-g$를 $C(0, R)$로 제한한 것은 [[strongly-separated-attractors|강한 분리 조건]]을 만족하는 축소사상계이고, 그 [[attractor-of-an-iterated-function-system|끌개]]는 $\mathrm{J}_c = \mathrm{K}_c$이며
   $$
   \begin{aligned}
   \frac{\ln 2}{\ln(2R)} &\le \dim_{\mathrm H} \mathrm{J}_c \le \underline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \overline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \frac{\ln 2}{\ln\bigl(2\sqrt{|c| - R}\bigr)}
   \end{aligned}
   $$
   이다.
3. (**$|c|$가 커질 때**) $|c| \ge 6$이면
   $$
   \begin{aligned}
   \frac{2 \ln 2}{\ln |c| + 4 \ln 2} &\le \dim_{\mathrm H} \mathrm{J}_c \\
   &\le \overline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \frac{2 \ln 2}{\ln |c| + \ln 2}
   \end{aligned}
   $$
   이다. 따라서 모든 실수 $\varepsilon > 0$에 대하여 실수 $M$이 있어, $|c| > M$이면 $\overline{\dim}_{\mathrm B} \mathrm{J}_c < \varepsilon$이고 $\bigl|\ln|c| \cdot \dim_{\mathrm H} \mathrm{J}_c - 2 \ln 2\bigr| < \varepsilon$이다.
4. (차원이 $1$보다 작은 경우) $|c| > 2 + \sqrt2$이면 $\overline{\dim}_{\mathrm B} \mathrm{J}_c < 1$이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$, the Julia set $\mathrm{J}_c$ is that of the entry on the Julia set, and $\operatorname{Mand}$ is the Mandelbrot set. Open balls $B(a, r)$, closed balls $C(a, r)$ and the metric of $\mathbb{C}$ are those of the entry on the complex plane as a metric space. The Hausdorff dimension $\dim_{\mathrm H}$ is that of the entry of that name, and the lower and upper box dimensions of subsets of $\mathbb{C}$ are as defined in the entry on the open set condition. Let $c$ be a complex number and put
$$
R = \frac{1 + \sqrt{1 + 4|c|}}{2}.
$$
Then $R^2 = R + |c|$.

1. (Two inverse branches) Let $|c| > 2$. Then $R < |c|$ and $c \notin \operatorname{Mand}$. There is a holomorphic function $g : B(0, |c|) \to \mathbb{C}$ with $g(w)^2 = w - c$ for every $w \in B(0, |c|)$. For such a $g$, both $g$ and $-g$ map $C(0, R)$ into $C(0, R)$, and
   $$
   \begin{aligned}
   \frac{|w - w'|}{2R} &\le |g(w) - g(w')| \\
   &\le \frac{|w - w'|}{2\sqrt{|c| - R}}
   \end{aligned}
   $$
   for all $w, w' \in C(0, R)$.
2. (**Bounds for the dimension**) If $|c| > \dfrac54 + \dfrac{\sqrt5}{2}$, then $2\sqrt{|c| - R} > 1$. In this case the restrictions to $C(0, R)$ of $g$ and $-g$ from (1) form an iterated function system satisfying the strong separation condition, its attractor is $\mathrm{J}_c = \mathrm{K}_c$, and
   $$
   \begin{aligned}
   \frac{\ln 2}{\ln(2R)} &\le \dim_{\mathrm H} \mathrm{J}_c \le \underline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \overline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \frac{\ln 2}{\ln\bigl(2\sqrt{|c| - R}\bigr)}.
   \end{aligned}
   $$
3. (**As $|c|$ grows**) If $|c| \ge 6$, then
   $$
   \begin{aligned}
   \frac{2 \ln 2}{\ln |c| + 4 \ln 2} &\le \dim_{\mathrm H} \mathrm{J}_c \\
   &\le \overline{\dim}_{\mathrm B} \mathrm{J}_c \\
   &\le \frac{2 \ln 2}{\ln |c| + \ln 2}.
   \end{aligned}
   $$
   Hence for every real $\varepsilon > 0$ there is a real number $M$ such that $|c| > M$ implies $\overline{\dim}_{\mathrm B} \mathrm{J}_c < \varepsilon$ and $\bigl|\ln|c| \cdot \dim_{\mathrm H} \mathrm{J}_c - 2 \ln 2\bigr| < \varepsilon$.
4. (When the dimension is less than $1$) If $|c| > 2 + \sqrt2$, then $\overline{\dim}_{\mathrm B} \mathrm{J}_c < 1$.
:::

## 직관

$z^2 + c$를 거꾸로 돌리는 것은 $w$에 $\pm\sqrt{w - c}$를 대응시키는 일입니다. $c$가 원점에서 아주 멀면, 원점 둘레의 원판에서 볼 때 $w - c$는 거의 $-c$이고 제곱근은 거의 $\pm\sqrt{-c}$입니다. 그래서 원판은 $\sqrt{-c}$와 $-\sqrt{-c}$ 둘레의 작은 조각 둘로 옮겨집니다. 제곱근의 미분계수는 $\frac{1}{2\sqrt{w - c}}$이므로 줄이는 비는 $\frac{1}{2\sqrt{|c|}}$쯤입니다.

비가 $\frac{1}{2\sqrt{|c|}}$인 조각 둘로 이루어진 자기닮음 집합이라면 차원은 $\frac{\ln 2}{\ln(2\sqrt{|c|})}$이고, 이것은 $\frac{2\ln 2}{\ln|c| + 2\ln 2}$입니다. 줄리아 집합은 자기닮음 집합이 아니지만, 원판 안에서 비가 $\frac{1}{2R}$과 $\frac{1}{2\sqrt{|c| - R}}$ 사이에 있으므로 [[bi-lipschitz-iterated-function-systems|거리를 위아래로 누르는 축소사상계]]의 정리가 차원을 비슷한 두 수 사이에 가둡니다. $|c|$가 클수록 두 비의 로그는 서로 가까워지고 어림은 정확해집니다.

[[cantor-julia-sets|망델브로 집합 밖의 줄리아 집합]]에서는 $c$가 망델브로 집합 밖이기만 하면 되었지만, 거리를 유사쌍곡거리로 바꾸어야 했습니다. 바꾼 거리로는 축소하는 비를 정확히 알기 어려워 차원의 값에 관해 얻는 것이 적습니다. 여기서는 $|c|$가 조금 더 크다고 가정하는 대신 보통 거리를 그대로 쓰고, 그래서 두 비를 식으로 적을 수 있습니다.

## 증명

:::idea
$g(w)^2 - g(w')^2 = w - w'$에서 비의 아래쪽 어림이 나오고, 원판 위에서 $g'$을 적분하면 위쪽 어림이 나온다. 채워진 줄리아 집합이 두 역가지로 변하지 않는 콤팩트 집합이라는 것에서 그것이 끌개임을 알고, 거리를 위아래로 누르는 축소사상계의 정리를 쓴다.
:::

:::hint
$(g(w) - g(w'))(g(w) + g(w'))$를 계산해 보십시오. 둘째 인수의 절댓값은 얼마 이하입니까?
:::

:::hint
$|c| = R^2 - R$이므로 $|c|$에 관한 조건은 모두 $R$에 관한 조건으로 바꿀 수 있습니다.
:::

:::proof
$R$은 방정식 $R^2 - R = |c|$의 $1$ 이상인 해이고, $R \ge 1$에서 $R^2 - R$은 $R$에 대하여 순증가한다. 그러므로 $R_0 \ge 1$이면 $|c| > R_0^2 - R_0$인 것은 정확히 $R > R_0$일 때이다. 등호를 넣어도 같다.

**1의 증명.** $|c| > 2 = 2^2 - 2$이므로 $R > 2$이고, $|c| = R(R - 1) > R$이다. [[mandelbrot-set|망델브로 집합]]의 (2)에 의해 $c \notin \operatorname{Mand}$이다.

$w \in B(0, |c|)$이면 $w \ne c$이므로 $w - c$는 $B(0, |c|)$에서 값이 $0$이 되지 않는 정칙함수이다. 열린 공은 단일연결 영역이므로([[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)) [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (5)에 의해 $g$가 있다.

$w \in C(0, R)$이면 $|g(w)|^2 = |w - c|$이고 $|c| - R \le |w - c| \le R + |c| = R^2$이므로
$$
\sqrt{|c| - R} \le |g(w)| \le R
$$
이다. 특히 $g$와 $-g$는 $C(0, R)$를 자신 안으로 보낸다.

$w, w' \in C(0, R)$라 하자. $g(w)^2 - g(w')^2 = w - w'$이므로
$$
\begin{aligned}
|w - w'| &= |g(w) - g(w')| \\
&\quad \cdot |g(w) + g(w')| \\
&\le 2R\,|g(w) - g(w')|
\end{aligned}
$$
이다. 이것이 아래쪽 부등식이다. 위쪽을 보자. 정칙 로그와 정칙 n제곱근의 (2)의 (ii)에 의해 $g'(z) = \frac{1}{2g(z)}$이고, $g$는 연속이며 $0$이 되지 않으므로 $g'$은 연속이다. $w'$에서 $w$로 가는 [[path-in-the-complex-plane|선분 경로]] $\sigma$의 상의 점은 $0 \le t \le 1$인 $t$로 $(1 - t)w' + tw$로 쓰이고 절댓값이 $R$ 이하이므로, $\sigma$의 상은 $C(0, R)$에 포함된다. $g$는 $B(0, |c|)$ 위의 $g'$의 복소 원시함수이므로 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)의 (i)과 [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (1), (2)에 의해
$$
\begin{aligned}
|g(w) - g(w')| &= \Bigl|\int_\sigma g'\Bigr| \\
&\le \frac{|w - w'|}{2\sqrt{|c| - R}}
\end{aligned}
$$
이다. $-g$에서도 두 부등식은 같다.

**2의 증명.** $R_0 = 1 + \frac{\sqrt5}{2}$이면 $R_0^2 - R_0 = \frac54 + \frac{\sqrt5}{2}$이다. 따라서 $R > R_0$이고 $|c| - R = (R - 1)^2 - 1 > \frac54 - 1 = \frac14$이다. 이것으로 $2\sqrt{|c| - R} > 1$이다. $\frac54 + \frac{\sqrt5}{2} > 2$이므로 (1)을 쓸 수 있다.

$a = \frac{1}{2R}$, $b = \frac{1}{2\sqrt{|c| - R}}$로 두면 (1)에 의해 $0 < a \le b < 1$이고, $C(0, R)$는 $\mathbb{C}$의 콤팩트 부분집합이므로 완비이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)와 [[compact-metric-space-is-complete|콤팩트 거리공간은 완비이다]]의 (2)). $f_1 = g$, $f_2 = -g$를 $C(0, R)$로 제한한 것은 축소 상수가 $b$, $b$인 $C(0, R)$ 위의 [[iterated-function-system|축소사상계]]이다.

*끌개.* [[filled-julia-set|채워진 줄리아 집합]]의 (2)의 (iii), (3)의 (ii), (5)에 의해 $\mathrm{K}_c$는 $C(0, R)$에 포함되는 공집합이 아닌 콤팩트 집합이다. $w \in \mathrm{K}_c$이면 $f_c(\pm g(w)) = w \in \mathrm{K}_c$이므로 (3)의 (i)에 의해 $\pm g(w) \in \mathrm{K}_c$이다. 거꾸로 $z \in \mathrm{K}_c$이면 $w = f_c(z) \in \mathrm{K}_c$이고 $z^2 = w - c = g(w)^2$이므로 $z = g(w)$이거나 $z = -g(w)$이다. 따라서 $f_1(\mathrm{K}_c) \cup f_2(\mathrm{K}_c) = \mathrm{K}_c$이고, 끌개의 (1)에 의해 끌개는 $\mathrm{K}_c$이다. $c \notin \operatorname{Mand}$이므로 [[cantor-julia-sets|망델브로 집합 밖의 줄리아 집합]]의 (5)의 (i)에 의해 $\mathrm{K}_c = \mathrm{J}_c$이다.

*강한 분리.* $w, w' \in C(0, R)$이고 $g(w) = -g(w')$이면 양쪽을 제곱해 $w = w'$이고, $2g(w) = 0$이 되어 $|g(w)| \ge \sqrt{|c| - R} > 0$에 어긋난다. 그러므로 $f_1$과 $f_2$의 상은 서로소이다.

*차원.* 두 수 $a$, $a$의 지수는 [[similarity-exponent|축소비의 지수]]의 (1)의 (iii)에 의해 $\frac{\ln 2}{\ln(2R)}$이고, $b$, $b$의 지수는 $\frac{\ln 2}{\ln(2\sqrt{|c| - R})}$이다. 거리를 위아래로 누르는 축소사상계의 (2)를 $X = C(0, R)$에 쓰면 된다.

**3의 증명.** $|c| \ge 6 = 3^2 - 3$이므로 $R \ge 3$이고, $|c| = R(R - 1) \ge 2R$이다. 그러므로 $R \le \frac{|c|}{2}$이고
$$
\begin{gathered}
R^2 = R + |c| \le \tfrac32 |c| \le 4|c|, \\
|c| - R \ge \tfrac12 |c|
\end{gathered}
$$
이다. 첫 줄에서 $2R \le 4\sqrt{|c|}$이므로 $\ln(2R) \le \frac12(\ln|c| + 4\ln 2)$이다. 둘째 줄에서 $2\sqrt{|c| - R} \ge \sqrt{2|c|}$이므로 $\ln\bigl(2\sqrt{|c| - R}\bigr) \ge \frac12(\ln|c| + \ln 2)$이다. $6 > \frac54 + \frac{\sqrt5}{2}$이므로 (2)에 넣으면 부등식을 얻는다.

$\ln|c|$를 $T$로 쓰면 양 끝은 $\frac{2\ln 2}{T + 4\ln 2}$와 $\frac{2\ln 2}{T + \ln 2}$이다. $T$가 커지면 오른쪽 끝은 $0$으로 가고, 양 끝에 $T$를 곱한 것은 모두 $2\ln 2$로 간다. $|c|$가 커지면 $T$는 한없이 커지므로 마지막 문장을 얻는다.

**4의 증명.** $R_0 = 1 + \sqrt2$이면 $R_0^2 - R_0 = 2 + \sqrt2$이다. 따라서 $R > R_0$이고 $|c| - R = (R - 1)^2 - 1 > 1$이다. $2 + \sqrt2 > \frac54 + \frac{\sqrt5}{2}$이므로 (2)를 쓸 수 있고, $2\sqrt{|c| - R} > 2$이므로 위 상자 차원은 $1$보다 작다.
:::

## 예시와 반례

:::example[$c = -6$의 줄리아 집합의 차원]
$|c| = 6$이면 $R = \frac{1 + \sqrt{25}}{2} = 3$이고 $|c| - R = 3$입니다. (2)에 의해
$$
\begin{aligned}
\frac{\ln 2}{\ln 6} &\le \dim_{\mathrm H} \mathrm{J}_{-6} \\
&\le \frac{\ln 2}{\ln(2\sqrt3)}
\end{aligned}
$$
이고, 두 수는 $0.3868\cdots$과 $0.5578\cdots$입니다. $-3 \le w \le 3$이면 $w + 6 > 0$이라 $\pm g(w)$는 실수 $\pm\sqrt{w + 6}$이고 절댓값이 $\sqrt3$ 이상 $3$ 이하입니다. 그래서 $\mathrm{J}_{-6}$은 실수의 두 구간 $[-3, -\sqrt3]$과 $[\sqrt3, 3]$에 들어 있는 집합인데, 차원이 $1$보다 작으므로 길이가 $0$입니다. 어림은 $|c|$에만 달려 있으므로 $|c| = 6$인 모든 복소수 $c$에서 같은 두 수가 나옵니다.
:::

:::example[$|c|$를 키워 가며]
(2)의 두 수를 $|c|$마다 계산하면 다음과 같습니다.

| $\lvert c\rvert$ | 아래쪽 | 위쪽 |
|---|---|---|
| $3$ | $0.4538$ | $1.3516$ |
| $10$ | $0.3462$ | $0.4296$ |
| $50$ | $0.2548$ | $0.2700$ |
| $10^6$ | $0.09118$ | $0.09119$ |

값은 끝자리 아래를 버린 것입니다. $|c| = 3$에서는 위쪽 어림이 $1$보다 커서 쓸모가 적지만, $|c|$가 커지면 두 수의 차이가 빠르게 줄어듭니다. 차원이 $0$으로 가는 속도는 느립니다. $|c|$가 백만이어도 차원은 $0.09$쯤입니다.
:::

:::counterexample[$|c|$가 $2$보다 조금 클 때]
$|c| = 2.1$이면 $c \notin \operatorname{Mand}$이고 (1)은 성립하지만, $R = 2.0329\cdots$이고 $2\sqrt{|c| - R} = 0.5177\cdots$입니다. (1)의 위쪽 어림의 계수가 $1$보다 커서 $g$가 $C(0, R)$에서 거리를 줄인다고 말할 수 없습니다. 실제로 $w$가 $c$에 가까운 쪽의 경계점이면 $|g'(w)|$가 그 계수와 같으므로, 이 어림을 고쳐서 될 일도 아닙니다. 이런 $c$에서도 줄리아 집합은 완전 비연결이지만, [[cantor-julia-sets|망델브로 집합 밖의 줄리아 집합]]의 정리는 거리를 바꾸어 그것을 증명했습니다.
:::

:::counterexample[망델브로 집합의 원소에서]
$c = 0$이면 $\mathrm{K}_0 = C(0, 1)$이고 $\mathrm{J}_0$은 단위원입니다. 단위원은 서로 다른 두 점을 가진 연결집합이므로 하우스도르프 차원이 $1$ 이상입니다. $c = -2$일 때의 $\mathrm{J}_{-2}$는 길이가 $4$인 선분이고 차원이 $1$입니다. 이 $c$들에서는 원판 $C(0, R)$가 $c$를 원소로 가집니다. $C(0, R)$를 품는 열린집합에서 $g(w)^2 = w - c$인 정칙함수 $g$가 있다면 양쪽을 미분해 $2g(w)g'(w) = 1$인데, $w = c$에서 왼쪽이 $0$이라 모순입니다. 그래서 이 정리의 방법을 쓸 수 없습니다.
:::

## 확인 질문

:::check[왜 두 역가지의 비가 같은가?]
$g$와 $-g$는 다른 사상인데 (2)에서 같은 $a$와 $b$를 썼습니다. 까닭은 무엇입니까?

---

$|(-g)(w) - (-g)(w')| = |g(w) - g(w')|$이기 때문입니다. $-g$는 $g$를 적용한 뒤 원점을 중심으로 반 바퀴 돌린 것이고, 돌리는 일은 거리를 바꾸지 않습니다.
:::

:::check[(3)의 어림에서 $c$의 편각은 어디에 있는가?]
$c = 100$과 $c = -100$의 줄리아 집합은 차원이 같습니까?

---

이 정리는 그것을 말해 주지 않습니다. (2)와 (3)의 양 끝은 $|c|$만으로 정해지므로 두 집합의 차원은 $0.2275\cdots$ 이상 $0.2358$ 이하라는 같은 범위에 듭니다. 같은 범위에 든다는 것과 값이 같다는 것은 다른 말입니다.
:::
