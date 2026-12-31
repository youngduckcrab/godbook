---
title: 압력의 미분계수와 자화
title_en: Magnetization as a Derivative of the Pressure
aliases: [압력의 기울기, 자화와 압력, 일차 상전이, 압력의 한쪽 미분계수, derivative of the pressure, first-order phase transition]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 압력을 외부장으로 미분하면, 오른쪽 미분계수는 플러스 상태의 자화이고 왼쪽 미분계수는 마이너스 상태의 자화이다. 따라서 압력이 외부장 0에서 꺾이는 것은 자발 자화가 양수라는 것과 같은 말이다.
requires: [ising-pressure, spontaneous-magnetization, infinite-volume-spin-correlations, lattice-ising-model, ising-model-on-a-finite-graph, mean-value-theorem, one-sided-derivative, one-sided-limit, limits-preserve-inequalities, continuous-function, derivative-and-monotonicity, sum-over-a-finite-set]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.3 소절, Exercise 21의 4번 (p.19)"
    checked: original
    note: "출처의 연습문제는 무작위 덩어리 모형의 자유 에너지의 한쪽 미분계수를 두 경계 조건의 변의 밀도와 잇는 것이다. 이 항목은 이징 모형의 압력을 외부장으로 미분한 경우이고, 스핀 뒤집기의 대칭을 써서 위와 아래의 어림을 한 번에 얻는다."
  - ref: bonati-peierls-argument
    loc: "1절, 식 (3)과 그 아래의 문단 (p.3)"
    checked: original
    note: "출처는 자발 자화를, 상자를 먼저 키운 다음 외부장을 양수 쪽에서 0으로 보낸 자화의 극한으로 정하고, 음수 쪽에서 보내면 부호가 바뀐다고 적는다. (4)는 이 극한이 플러스 경계 조건의 자화와 같다는 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$d$는 자연수, $\beta$는 $0$ 이상인 실수로 고정한다. 압력 $\psi(\beta, h)$는 [[ising-pressure|압력의 존재]]의 것이고, $m^{+}(\beta, h)$, $m^{-}(\beta, h)$, $m^*(\beta)$는 [[spontaneous-magnetization|자발 자화]]의 것이다. $\langle \cdot \rangle^{\mathrm{f}}_{\beta,h}$는 [[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 것이다. 한쪽 미분계수는 [[one-sided-derivative|한쪽 미분계수]]의 것이다. 다음이 성립한다.

1. (기울기와 자화) $h < h'$인 모든 실수 $h$, $h'$에서
   $$
   \begin{aligned}
   m^{+}(\beta, h) &\le \frac{\psi(\beta, h') - \psi(\beta, h)}{h' - h} \\
   &\le m^{-}(\beta, h')
   \end{aligned}
   $$
   이다. 특히 $m^{+}(\beta, h) \le m^{-}(\beta, h')$이다.
2. (한쪽 미분계수) 모든 실수 $h$에서, $h$의 함수 $\psi(\beta, h)$의 오른쪽 미분계수는 $m^{+}(\beta, h)$이고 왼쪽 미분계수는 $m^{-}(\beta, h)$이다.
3. (미분가능성) $\psi(\beta, \cdot)$가 $h$에서 미분가능한 것은 정확히 $m^{+}(\beta, h) = m^{-}(\beta, h)$일 때이고, 이때 미분계수는 그 값이다. 특히 $\psi(\beta, \cdot)$가 $0$에서 미분가능한 것은 정확히 $m^*(\beta) = 0$일 때이다.
4. (외부장을 $0$으로 보낼 때) $h$가 $0$으로 오른쪽에서 가면 $m^{+}(\beta, h)$와 $m^{-}(\beta, h)$는 $m^*(\beta)$로 수렴한다.
5. (자유 경계 조건) $0 < h$이면 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\beta,h} = m^{-}(\beta, h)$이고, $\langle \sigma_0 \rangle^{\mathrm{f}}_{\beta,0} = 0$이다.
:::

:::english
Fix a natural number $d$ and $\beta \ge 0$. Let $\psi(\beta, h)$ be the pressure, $m^\pm(\beta, h)$ the magnetizations, $m^*(\beta)$ the spontaneous magnetization and $\langle \cdot \rangle^{\mathrm{f}}_{\beta,h}$ the infinite-volume free expectation. The following hold.

1. (Slopes and magnetization) For all real $h < h'$, $m^+(\beta, h) \le \dfrac{\psi(\beta, h') - \psi(\beta, h)}{h' - h} \le m^-(\beta, h')$. In particular $m^+(\beta, h) \le m^-(\beta, h')$.
2. (One-sided derivatives) At every real $h$, the right derivative of $\psi(\beta, \cdot)$ is $m^+(\beta, h)$ and the left derivative is $m^-(\beta, h)$.
3. (Differentiability) $\psi(\beta, \cdot)$ is differentiable at $h$ if and only if $m^+(\beta, h) = m^-(\beta, h)$, and then this value is the derivative. In particular $\psi(\beta, \cdot)$ is differentiable at $0$ if and only if $m^*(\beta) = 0$.
4. (Letting the field tend to $0$) As $h$ tends to $0$ from the right, $m^+(\beta, h)$ and $m^-(\beta, h)$ converge to $m^*(\beta)$.
5. (Free boundary condition) If $h > 0$, then $\langle \sigma_0 \rangle^{\mathrm{f}}_{\beta,h} = m^-(\beta, h)$, and $\langle \sigma_0 \rangle^{\mathrm{f}}_{\beta,0} = 0$.
:::

## 직관

유한한 상자에서 분배함수의 로그를 외부장으로 미분하면 스핀의 합의 평균이 나옵니다. 그래서 압력의 기울기가 자화라는 것은 짐작할 만합니다. 문제는 자화가 둘이라는 것입니다. 압력은 경계 조건을 구별하지 못하는데 자화는 구별합니다. 정리는 둘 다 맞는다고 말합니다. 오른쪽에서 본 기울기가 플러스, 왼쪽에서 본 기울기가 마이너스입니다.

그림으로는 이렇습니다. $h$의 함수 $\psi$의 그래프는 볼록하고 좌우 대칭입니다. $m^*(\beta) = 0$이면 $h = 0$에서 바닥이 매끈합니다. $m^*(\beta) > 0$이면 바닥이 뾰족하게 꺾이고, 두 접선의 기울기가 $m^*(\beta)$와 $-m^*(\beta)$입니다. 외부장을 아주 조금만 양에서 음으로 바꾸어도 자석 전체의 방향이 뒤집힌다는 것이 이 꺾임입니다. 물리에서는 이것을 일차 상전이라 부릅니다.

(4)는 자발 자화를 경계 조건 없이 말하는 방법입니다. 작은 외부장을 걸어 두고 무한한 격자로 간 다음 외부장을 끄면 남는 자화가 $m^*(\beta)$입니다. 두 극한의 순서를 바꾸어 먼저 외부장을 끄면 유한한 상자의 자유 경계 조건에서는 $0$만 남습니다.

## 증명

:::idea
플러스 경계 조건의 상자에서 스핀의 기댓값은 어느 자리에서나 극한 $m^{+}$ 이상이다. 그래서 압력의 기울기는 왼쪽 끝의 $m^{+}$ 이상이고, 스핀 뒤집기로 옮기면 오른쪽 끝의 $m^{-}$ 이하이다.
:::

:::hint
$\psi(\beta, \cdot)$가 우함수라는 것을 써서 $h < h'$에서의 기울기를 $-h' < -h$에서의 기울기로 바꾸어라.
:::

:::hint
$m^{-}(\beta, h') \le m^{+}(\beta, h')$이고 $m^{+}$는 오른쪽 연속이다.
:::

:::proof
$\beta$를 줄여 쓴다.

**(1)** $g_n(h) = |\Lambda_n|^{-1}\ln Z^{+}_{\Lambda_n;\beta,h}$로 두자. [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)에 의해 $g_n$은 미분가능하고 $g_n'(h) = |\Lambda_n|^{-1}\sum_{x \in \Lambda_n}\langle \sigma_x \rangle^{+}_{\Lambda_n;h}$이다. $\sigma_x$는 증가함수이므로 무한 격자의 스핀 상관의 (2)의 (ii)와 자발 자화의 (3)에 의해
$$
m^{+}(h) = \langle \sigma_x \rangle^{+}_{h} \le \langle \sigma_x \rangle^{+}_{\Lambda_n;h}
$$
이고, 따라서 모든 $h$에서 $m^{+}(h) \le g_n'(h)$이다. $h < h'$이면 [[mean-value-theorem|평균값 정리]]에 의해 $h < s < h'$인 $s$가 있어
$$
\begin{aligned}
\frac{g_n(h') - g_n(h)}{h' - h} &= g_n'(s) \\
&\ge m^{+}(s) \ge m^{+}(h)
\end{aligned}
$$
이다. 마지막 부등식은 $m^{+}$가 단조증가하기 때문이다. $n$을 키우면 압력의 존재의 (2)에 의해 $m^{+}(h) \le (\psi(h') - \psi(h))/(h' - h)$이다.

이것을 $-h' < -h$에 쓰고 $\psi(-h) = \psi(h)$를 쓰면
$$
\begin{aligned}
m^{+}(-h') &\le \frac{\psi(-h) - \psi(-h')}{h' - h} \\
&= -\frac{\psi(h') - \psi(h)}{h' - h}
\end{aligned}
$$
이다. $m^{-}(h') = -m^{+}(-h')$이므로 둘째 부등식이다.

**(2)** (1)과 $m^{-}(h') \le m^{+}(h')$에 의해, $h < h'$이면 기울기는 $m^{+}(h)$ 이상 $m^{+}(h')$ 이하이다. $h'$이 $h$로 오른쪽에서 가면 $m^{+}(h')$은 $m^{+}(h)$로 수렴하므로 기울기도 그렇다([[one-sided-limit|한쪽 극한]]의 (5)의 (vii)과 (8)). 왼쪽은 $\psi$가 우함수라는 것에서 나온다. $s < h$이면
$$
\frac{\psi(h) - \psi(s)}{h - s} = -\frac{\psi(-s) - \psi(-h)}{(-s) - (-h)}
$$
이고, $s$가 $h$로 왼쪽에서 가면 $-s$는 $-h$로 오른쪽에서 가므로 오른쪽은 $-m^{+}(-h) = m^{-}(h)$로 수렴한다.

**(3)** 한쪽 미분계수의 (2)에 의해 $h$에서 미분가능한 것은 정확히 두 한쪽 미분계수가 같을 때이다. $h = 0$이면 $m^{-}(0) = -m^*$이므로 조건은 $m^* = -m^*$, 곧 $m^* = 0$이다.

**(4)** $0 < h$이면 (1)에 의해 $m^* = m^{+}(0) \le m^{-}(h) \le m^{+}(h)$이고, $m^{+}(h)$는 $m^{+}(0)$으로 수렴한다.

**(5)** $0 < h$라 하자. 자유 경계 조건의 값은 $0$이고 $-1$ 이상 $1$ 이하이므로, 유한한 상자에서의 비교([[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (5)의 (ii))의 극한에 의해 $m^{-}(h) \le \langle \sigma_0 \rangle^{\mathrm{f}}_h \le m^{+}(h)$이다. 거꾸로 $0 < s < h$이면 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_n}$이 $n$에 대하여 줄지 않으므로 (1)에 의해
$$
\begin{aligned}
\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_n;s} &\le \langle \sigma_0 \rangle^{\mathrm{f}}_{s} \\
&\le m^{+}(s) \le m^{-}(h)
\end{aligned}
$$
이다. 왼쪽은 $s$의 연속함수이므로 $s$를 $h$로 보내면 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_n;h} \le m^{-}(h)$이고, $n$을 키우면 $\langle \sigma_0 \rangle^{\mathrm{f}}_h \le m^{-}(h)$이다. $h = 0$이면 스핀 뒤집기에 의해 모든 $\langle \sigma_0 \rangle^{\mathrm{f}}_{\Lambda_n;0}$이 $0$이다.
:::

## 예시와 반례

:::example[1차원의 자화]
$d = 1$이면 압력의 존재의 (5)의 식은 $h$에 대하여 미분가능하고, 미분하면
$$
\begin{aligned}
m^{+}(\beta, h) &= m^{-}(\beta, h) \\
&= \frac{\sinh h}{\sqrt{\sinh^2 h + e^{-4\beta}}}
\end{aligned}
$$
입니다. $h = 0$에서 $0$이라 자발 자화가 $0$이라는 것과 맞습니다. $\beta$가 크면 $e^{-4\beta}$가 매우 작아서, $0$이 아닌 작은 $h$에서도 값이 $1$이나 $-1$에 가깝습니다. 꺾인 것처럼 보이지만 꺾이지는 않습니다.
:::

:::counterexample[유한한 상자에서는 꺾이지 않는다]
어떤 유한한 영역과 경계 조건에서도 $\ln Z^{\eta}_{\Lambda;\beta,h}$는 $h$에 대하여 무한 번 미분가능합니다. 그래서 $m^*(\beta) > 0$인 $\beta$가 있다면, 그때 압력이 $0$에서 꺾이는 것은 극한에서만 생기는 일입니다. (3)을 유한한 상자의 분배함수에 대한 말로 읽으면 거짓이 됩니다.
:::

## 확인 질문

:::check[압력이 h에서 미분가능하지 않으면 자화는 h에서 어떤 모습인가?]
(1)에 의해 $s < h < s'$이면 $m^{+}(s) \le m^{-}(h) \le m^{+}(h) \le m^{-}(s')$입니다. $m^{-}(h) < m^{+}(h)$이면 자화는 $h$를 지날 때 적어도 $m^{+}(h) - m^{-}(h)$만큼 뜁니다. $h = 0$이면 뛰는 크기는 $2m^*(\beta)$입니다.
:::

:::check[(5)에 의해 자유 경계 조건은 왜 플러스가 아니라 마이너스 쪽의 값을 갖는가?]
$0 < h$이면 자유 경계 조건은 상자를 키울수록 커지는 값의 극한이라 아래에서 다가가고, $m^{-}(h)$도 아래에서 다가가는 극한입니다. $m^{+}(h) = m^{-}(h)$인 $h$에서는 이 구별이 사라집니다.
:::
