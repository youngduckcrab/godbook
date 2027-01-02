---
title: 오랜 뒤의 자유 입자
title_en: The Large-Time Profile of a Free Particle
aliases: [자유 입자의 점근 모양, 오랜 시간 뒤의 자유 슈뢰딩거 해, 국소 감쇠, large-time asymptotics of the free Schrödinger equation, local decay, free particle profile]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "35B40"]
level: grad
summary: 시간이 많이 지난 자유 입자의 상태는 처음값의 푸리에 변환을 시간에 비례하게 늘이고 위상을 곱한 것에 가까워진다. 그 오차를 어림하고, 위치를 시간으로 나눈 값의 분포가 운동량의 분포로 가는 것, 유계인 영역에 남는 확률이 없어지는 것, 정상상태가 없는 것을 증명한다.
requires: [free-schrodinger-equation, free-schrodinger-propagator, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, unitary-and-normal-operators, integral-on-an-open-set, square-integrable-functions-on-an-open-set]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[25.2] 절, pp. 118–119"
    checked: original
    note: "출처에는 이 항목이 쓰는 자유 입자의 핵이 있다. 핵의 지수를 펼쳐 오랜 뒤의 모양을 읽는 증명은 이 사이트에서 썼다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "정리 5.4 와 그 증명, pp. 44–45; 연습문제 5.7, p. 45"
    checked: original
    note: "출처는 클라인–고든 방정식의 파동묶음이 군속도로 움직이는 공 안에 모인다는 것을 정류위상으로 보이고, 자유 슈뢰딩거 방정식의 경우를 문제로 낸다. 운동량이 오랜 뒤의 자리를 정한다는 (3)과 같은 발상이다."
  - ref: laugesen-spectral-theory-pde
    loc: "15장 Laplacian (free Schrödinger) on all of space, Spectral decomposition (p.88)"
    checked: original
    note: "공간 전체에서 −Δ 에 제곱적분가능한 고유함수가 없다는 것을 푸리에 변환으로 보인다. (5)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
기호는 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 것이고, $e_t(x) = e^{i\lVert x \rVert^2/(2t)}$과 전사인 유니터리 사상 $\mathcal{D}_t$는 [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 것이다. $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$이고, $0$이 아닌 실수 $t$에 대하여
$$
a_t = \mathsf{M}_{e_t}\,\mathcal{D}_t\,\mathbf{F}u
$$
로 둔다. $u = Jf$이고 $f \in \mathcal{S}(\mathbb{R}^n)$이면 $a_t$는 함수
$$
(2\pi it)^{-n/2}\,e^{i\lVert x \rVert^2/(2t)}\,\mathsf{F}f\Bigl(\frac{x}{2\pi t}\Bigr)
$$
의 원소이다. 집합 $B \subseteq \mathbb{R}^n$에 대하여 $\mathbf{1}_B$는 $B$에서 $1$, 그 밖에서 $0$인 함수이고, $\mathbf{1}_B$가 상자마다 적분가능하면 $\mathsf{M}_{\mathbf{1}_B}u$를 $\mathbf{1}_Bu$로 쓴다. 실수 $c \ne 0$에 대하여 $cB = \{cx : x \in B\}$이다.

다음이 성립한다.

1. (**점근 모양**) 모든 $t \ne 0$에서 $\lVert a_t \rVert = \lVert u \rVert$이고
   $$
   \begin{aligned}
   &\lVert U_0(t)u - a_t \rVert \\
   &\quad = \lVert \mathsf{M}_{e_t}u - u \rVert
   \end{aligned}
   $$
   이며, $|t|$가 커질 때 이 값은 $0$으로 간다.
2. (**오차**) $\lVert x \rVert^2u$가 $\mathbf{L}^2$에 있으면 모든 $t \ne 0$에서
   $$
   \lVert U_0(t)u - a_t \rVert \le \frac{1}{2|t|}\,\bigl\lVert \lVert x \rVert^2u \bigr\rVert
   $$
   이다.
3. (**속도의 분포**) $G \subseteq \mathbb{R}^n$이 열린집합이고 $\mathbf{1}_G$가 상자마다 적분가능하면, $t > 0$에서
   $$
   \begin{aligned}
   &\bigl|\,\lVert \mathbf{1}_{tG}U_0(t)u \rVert \\
   &\quad - \lVert \mathbf{1}_{(2\pi)^{-1}G}\mathbf{F}u \rVert\,\bigr| \\
   &\ \le \lVert \mathsf{M}_{e_t}u - u \rVert
   \end{aligned}
   $$
   이다. 따라서 $t$가 커질 때 $\lVert \mathbf{1}_{tG}U_0(t)u \rVert$는 $\lVert \mathbf{1}_{(2\pi)^{-1}G}\mathbf{F}u \rVert$로 수렴한다.
4. (**국소 감쇠**) $B \subseteq \mathbb{R}^n$이 유계이고 $\mathbf{1}_B$가 상자마다 적분가능하면, $|t|$가 커질 때 $\lVert \mathbf{1}_BU_0(t)u \rVert$는 $0$으로 간다.
5. (**정상상태가 없다**) $E \in \mathbb{R}$이고 모든 $t \in \mathbb{R}$에서 $U_0(t)u = e^{-iEt}u$이면 $u = 0$이다.
:::

:::english
Notation is that of the entry on solving the free Schrödinger equation by the Fourier transform, and $e_t(x) = e^{i\lVert x \rVert^2/(2t)}$ and the surjective unitary map $\mathcal{D}_t$ are those of the entry on the free propagator. Let $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and, for a nonzero real number $t$, put
$$
a_t = \mathsf{M}_{e_t}\,\mathcal{D}_t\,\mathbf{F}u .
$$
If $u = Jf$ with $f \in \mathcal{S}(\mathbb{R}^n)$, then $a_t$ is the element given by the function $(2\pi it)^{-n/2}\,e^{i\lVert x \rVert^2/(2t)}\,\mathsf{F}f\bigl(\frac{x}{2\pi t}\bigr)$. For a set $B \subseteq \mathbb{R}^n$, $\mathbf{1}_B$ is the function equal to $1$ on $B$ and $0$ elsewhere, and if $\mathbf{1}_B$ is integrable on every box we write $\mathbf{1}_Bu$ for $\mathsf{M}_{\mathbf{1}_B}u$. For real $c \ne 0$ we write $cB = \{cx : x \in B\}$.

The following hold.

1. (Asymptotic profile) For every $t \ne 0$ we have $\lVert a_t \rVert = \lVert u \rVert$ and
   $$
   \begin{aligned}
   &\lVert U_0(t)u - a_t \rVert \\
   &\quad = \lVert \mathsf{M}_{e_t}u - u \rVert
   \end{aligned}
   $$
   and this tends to $0$ as $|t|$ grows.
2. (Error) If $\lVert x \rVert^2u$ is in $\mathbf{L}^2$, then for every $t \ne 0$
   $$
   \lVert U_0(t)u - a_t \rVert \le \frac{1}{2|t|}\,\bigl\lVert \lVert x \rVert^2u \bigr\rVert .
   $$
3. (Distribution of the velocity) If $G \subseteq \mathbb{R}^n$ is open and $\mathbf{1}_G$ is integrable on every box, then for $t > 0$
   $$
   \begin{aligned}
   &\bigl|\,\lVert \mathbf{1}_{tG}U_0(t)u \rVert \\
   &\quad - \lVert \mathbf{1}_{(2\pi)^{-1}G}\mathbf{F}u \rVert\,\bigr| \\
   &\ \le \lVert \mathsf{M}_{e_t}u - u \rVert .
   \end{aligned}
   $$
   Hence $\lVert \mathbf{1}_{tG}U_0(t)u \rVert$ converges to $\lVert \mathbf{1}_{(2\pi)^{-1}G}\mathbf{F}u \rVert$ as $t$ grows.
4. (Local decay) If $B \subseteq \mathbb{R}^n$ is bounded and $\mathbf{1}_B$ is integrable on every box, then $\lVert \mathbf{1}_BU_0(t)u \rVert$ tends to $0$ as $|t|$ grows.
5. (No stationary states) If $E \in \mathbb{R}$ and $U_0(t)u = e^{-iEt}u$ for all $t \in \mathbb{R}$, then $u = 0$.
:::

## 직관

고전 입자 여럿이 원점 가까이에서 저마다 다른 속도로 출발했다고 합시다. 오랜 시간이 지나면 처음 위치의 차이는 중요하지 않고, 시각 $t$에 $x$에 있는 입자는 속도가 $x/t$인 입자입니다. 위치의 분포가 속도의 분포를 $t$배로 늘인 것이 됩니다. (1)과 (3)은 양자역학의 자유 입자도 그렇다는 말입니다. 운동량 $2\pi\xi$가 곧 속도이므로 $x = 2\pi t\xi$에서 $\mathbf{F}u(\xi)$를 봅니다.

이 어림을 쓰면 오랜 뒤에 어느 방향으로 얼마나 갔는지를 해를 구하지 않고 처음값의 푸리에 변환만으로 계산할 수 있습니다. 입자를 날려 보내고 멀리서 도착한 자리를 재는 실험이 운동량을 재는 실험이 되는 까닭입니다.

쓸 수 있는 것은 자유 입자일 때입니다. 퍼텐셜이 입자를 붙잡으면 정상상태가 있어 (4)와 (5)가 모두 깨집니다. 또 (1)은 $\mathbf{L}^2$ 노름의 말이고, 점마다의 어림을 주지 않습니다. 오차가 $1/|t|$로 줄어드는 것도 (2)처럼 처음값이 멀리서 충분히 작을 때에만 말한 것입니다.

## 증명

:::idea
$U_0(t) = \mathsf{M}_{e_t}\mathcal{D}_t\mathbf{F}\mathsf{M}_{e_t}$에서 처음에 곱하는 위상 $e_t$를 빼면 $a_t$가 된다. 나머지가 모두 유니터리 사상이므로 오차는 $\mathsf{M}_{e_t}u - u$의 노름과 정확히 같다.
:::

:::hint
(4)에서는 $a_t$를 반지름 $R$인 공에서 본 것이 $\mathbf{F}u$를 반지름이 얼마인 공에서 본 것과 같은지 계산하라.
:::

:::proof
**1의 증명.** [[free-schrodinger-propagator|자유 입자의 전파핵과 분산 어림]]의 (4)에 의해
$$
U_0(t)u - a_t = \mathsf{M}_{e_t}\mathcal{D}_t\mathbf{F}(\mathsf{M}_{e_t}u - u)
$$
이고 $\mathsf{M}_{e_t}$, $\mathcal{D}_t$, $\mathbf{F}$는 노름을 지킨다. $|e_t| = 1$이고 $|t|$가 커지면 $e_t$는 유계집합에서 고르게 $1$로 수렴하므로, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (5)를 $1/t$이 $0$으로 가는 경우에 쓰면 $\mathsf{M}_{e_t}u$는 $u$로 수렴한다.

**2의 증명.** 실수 $\theta$에서 $|e^{i\theta} - 1| \le |\theta|$이므로 $|e_t(x) - 1| \le \lVert x \rVert^2/(2|t|)$이다. 같은 항목의 (2)의 (iii)을 쓴다.

**3의 증명.** $t > 0$이고 $H = (2\pi)^{-1}G$라 하자. $\mathbf{1}_{tG}(x) = \mathbf{1}_H(x/(2\pi t))$이다. $g \in C_c(\mathbb{R}^n; \mathbb{C})$이면 두 함수
$$
\begin{gathered}
\mathbf{1}_{tG}(x)\,(2\pi it)^{-n/2}g\Bigl(\frac{x}{2\pi t}\Bigr), \\
(2\pi it)^{-n/2}(\mathbf{1}_Hg)\Bigl(\frac{x}{2\pi t}\Bigr)
\end{gathered}
$$
가 같으므로 $\mathbf{1}_{tG}\mathcal{D}_tJg = \mathcal{D}_t(\mathbf{1}_HJg)$이다. 두 쪽이 연속이고 $JC_c(\mathbb{R}^n; \mathbb{C})$가 조밀하므로 모든 $v \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$에서 $\mathbf{1}_{tG}\mathcal{D}_tv = \mathcal{D}_t(\mathbf{1}_Hv)$이다. $\mathsf{M}_{e_t}$는 $\mathbf{1}_{tG}$를 곱하는 것과 순서를 바꿀 수 있으므로
$$
\lVert \mathbf{1}_{tG}a_t \rVert = \lVert \mathcal{D}_t(\mathbf{1}_H\mathbf{F}u) \rVert = \lVert \mathbf{1}_H\mathbf{F}u \rVert
$$
이다. $\mathbf{1}_{tG}$를 곱해도 노름이 커지지 않으므로 $\lVert \mathbf{1}_{tG}U_0(t)u \rVert$와 $\lVert \mathbf{1}_{tG}a_t \rVert$의 차는 $\lVert U_0(t)u - a_t \rVert$ 이하이고, (1)을 쓴다.

**4의 증명.** $B$가 반지름이 $R$이고 중심이 원점인 열린 공 $B_R$에 포함된다고 하자. $\lVert \mathbf{1}_BU_0(t)u \rVert \le \lVert \mathbf{1}_{B_R}a_t \rVert + \lVert U_0(t)u - a_t \rVert$이고, (3)의 계산은 $t < 0$에서도 그대로 되어 $\lVert \mathbf{1}_{B_R}a_t \rVert = \lVert \mathbf{1}_{B_r}\mathbf{F}u \rVert$이다. 여기서 $r = R/(2\pi|t|)$이다. $\varepsilon > 0$이 주어지면 $\lVert \mathbf{F}u - Jg \rVert < \varepsilon$인 $g \in C_c(\mathbb{R}^n; \mathbb{C})$가 있고
$$
\begin{aligned}
&\lVert \mathbf{1}_{B_r}\mathbf{F}u \rVert \\
&\quad \le \varepsilon + \Bigl(\int_{B_r}|g|^2\Bigr)^{1/2}
\end{aligned}
$$
이다. $g$가 유계이므로 $|t|$가 커지면 마지막 적분은 $0$으로 간다. (1)과 함께 결론을 얻는다.

**5의 증명.** $B$가 유계인 열린 공이면 $\lVert \mathbf{1}_BU_0(t)u \rVert = |e^{-iEt}|\,\lVert \mathbf{1}_Bu \rVert$는 $t$에 따라 변하지 않고 (4)에 의해 $0$으로 가므로 $\mathbf{1}_Bu = 0$이다. 반지름을 키우면 $\mathbf{1}_Bu$가 $u$로 수렴하므로 $u = 0$이다.
:::

## 예시와 반례

:::example[오른쪽으로 갈 확률]
$n = 1$이고 $f(x) = (\pi s^2)^{-1/4}e^{-x^2/(2s^2) + ipx}$에서 출발한 입자가 오랜 뒤에 $x > 0$에 있을 확률을 구합시다. (3)에서 $G = (0, \infty)$로 두면 극한은 $\int_0^\infty|\mathsf{F}f(\xi)|^2d\xi$입니다. $k = 2\pi\xi$로 바꾸면 $|\mathsf{F}f|^2d\xi = \frac{s}{\sqrt\pi}e^{-s^2(k - p)^2}dk$이므로
$$
\begin{aligned}
&\frac{s}{\sqrt\pi}\int_0^\infty e^{-s^2(k - p)^2}\,dk \\
&\quad = \frac12 + \frac{1}{\sqrt\pi}\int_0^{sp}e^{-y^2}\,dy
\end{aligned}
$$
입니다. $sp = 1$이면 약 $0.921$입니다. 평균 운동량이 오른쪽이어도 약 $8\%$는 끝내 왼쪽으로 갑니다. 해를 시각마다 계산하지 않고 얻은 값입니다.
:::

:::example[어림이 실제로 얼마나 맞는가]
위의 예에서 $s = 1$, $p = 0$이면 정확한 확률밀도는 분산이 $\frac12(1 + t^2)$인 가우스 함수이고, $|a_t|^2$은 분산이 $\frac12t^2$인 가우스 함수입니다. 시각 $10$에 두 분산은 $50.5$와 $50$입니다. (2)의 오른쪽은 $\int x^4|f|^2dx = \frac34$이므로 $\frac{1}{20}\cdot\frac{\sqrt3}{2} \approx 0.043$입니다. 시각 $10$에 노름의 오차가 $0.044$ 이하이고, 시각 $100$에는 $0.0044$ 이하입니다.
:::

:::counterexample[붙잡힌 입자는 떠나지 않는다]
$V(x) = \frac12\lVert x \rVert^2$인 슈뢰딩거 방정식에는 $e^{-int/2}e^{-\lVert x \rVert^2/2}$이라는 해가 있습니다. 확률밀도가 시각에 따라 변하지 않으므로 유계인 영역에 남아 있는 확률도 변하지 않고, (4)와 같은 말은 거짓이 됩니다. (4)의 증명은 퍼텐셜이 없을 때의 인수분해를 썼고, 퍼텐셜이 입자를 붙잡으면 결론도 잃습니다.
:::

:::counterexample[유계가 아닌 영역에서는 없어지지 않는다]
(4)에서 $B$가 유계라는 가정을 빼면 거짓입니다. $B = (0, \infty)$이면 첫 예시에서 $\lVert \mathbf{1}_BU_0(t)u \rVert^2$은 양수로 수렴합니다. 전체 확률은 보존되므로 입자는 없어진 것이 아니라 멀리 간 것입니다.
:::

## 확인 질문

:::check[처음값 $f$가 실수값이면 오랜 뒤에 왼쪽과 오른쪽에 있을 확률은 어떻게 되는가($n = 1$)?]
둘 다 $\frac12\lVert u \rVert^2$으로 갑니다. 실수값이면 $|\mathsf{F}f(-\xi)| = |\mathsf{F}f(\xi)|$이므로 (3)의 극한이 양쪽에서 같습니다. 처음의 모양이 좌우로 비대칭이어도 그렇습니다.
:::

:::check[$a_t$의 위상 $e^{i\lVert x \rVert^2/(2t)}$은 자리 $x$에서 어떤 속도를 나타내는가?]
위상의 그래디언트는 $x/t$입니다. 원점에서 출발해 시각 $t$에 $x$에 닿은 입자의 속도와 같습니다. 그래서 큰 시각에는 자리마다 속도가 하나씩 정해진 것처럼 보입니다.
:::
