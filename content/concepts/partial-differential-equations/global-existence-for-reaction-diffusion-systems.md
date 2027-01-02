---
title: 모든 시간의 존재를 얻는 네 가지 방법
title_en: "Four Ways to Obtain Global Existence"
aliases: [반응확산 연립방정식의 모든 시간의 존재, 전역 존재의 네 가지 방법, global existence for reaction-diffusion systems, a priori bounds]
kind: method
field: partial-differential-equations
msc: ["35K57", "35A01", "35B45", "92D30"]
level: grad
summary: "반응확산 방정식의 해가 모든 시각에 있다는 것은 해가 유한한 시간에 한없이 커지지 않는다는 것과 같다. 반응항이 기껏해야 일차로 자랄 때, 유계인 직사각형이 지켜질 때, 큰 값에서 반응이 줄이는 쪽일 때, 성분을 하나씩 차례로 누를 수 있을 때의 네 가지 방법을 어떤 순서로 시험하는지와, 네 방법이 모두 멈추는 곳을 적는다."
requires: [maximal-solutions-of-reaction-diffusion-equations, reaction-diffusion-equation, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, invariant-rectangles-for-reaction-diffusion-systems, classical-reaction-diffusion-systems, mass-action-kinetics, mild-solutions-of-reaction-diffusion-equations]
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절 식 (1.3) (p.1), Proposition 2.1 의 증명 (p.4)"
    checked: original
    note: "출처는 방정식이 하나이고 f(u) < 0 (u > 1) 일 때 상수 max{1, sup φ} 를 윗해로 써서 해를 유계로 누른다. 이 항목의 (3)이 이 방법이고, 여기서는 해의 부호를 가정하지 않는다. 나머지 방법의 진술과 (1)–(5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수, $f : \mathbb{R}^m \to \mathbb{R}^m$은 [[mild-solutions-of-reaction-diffusion-equations|국소 립시츠]], $d_1, \dots, d_m > 0$이고 방정식은 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
이다. 해 $u$, 처음 값 $u_0$, 최대 존재 시각 $T^*$는 [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]의 세 자리 (가) $\mathbb{R}^n$, (나) 노이만 조건의 상자, (다) 경계값이 $0$인 유계 영역 가운데 하나의 것이다. $|y| = \max_i |y_i|$이고 $|u_0| \le M$이라 하자. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 (2)에 의해, 유한한 시간마다 $|u|$의 상계를 얻으면 $T^* = \infty$이다. 그 상계를 다음 순서로 찾는다.

- **쓸 수 있는 때.** 모든 $d_i$가 양수이고 처음 값이 유계일 때. $d_i = 0$인 성분이 있는 방정식은 이 강의의 존재 정리 밖에 있다.
- **첫째 단계.** $|f(y)|$가 $|y|$의 일차식으로 눌리는지 본다. 그러면 (1)로 끝난다.
- **둘째 단계.** 처음 값을 담는 유계인 직사각형 가운데 $f$가 면에서 바깥을 향하지 않는 것을 찾는다. 있으면 (2)로 끝난다. 방정식이 하나이면 (3)처럼 큰 $|s|$에서의 부호만 보면 된다.
- **셋째 단계.** $f$가 [[mass-action-kinetics|준양성]]이면 음이 아님을 먼저 얻고, 그것을 써서 다른 성분 없이 눌리는 성분을 찾는다. 그 상계를 다음 성분의 방정식에 넣는다. (4)가 본보기이다.
- **넷째 단계.** 반응항의 합이 $0$ 이하이고 확산계수가 모두 같으면 성분의 합을 본다((5)의 (ii)).
- **안 되는 때.** 반응이 정말로 폭발을 일으킬 때((5)의 (i)). 또 남은 성분의 방정식이 상계를 넣은 뒤에도 일차보다 빨리 자랄 때와, 반응항의 합은 $0$ 이하이지만 확산계수가 서로 다를 때에는 이 네 방법이 결론을 주지 않는다. 결론이 없다는 것은 해가 폭발한다는 뜻이 아니다.

다음이 성립한다.

1. (**일차로 자라는 반응항**) $a_0 \ge 0$, $b_0 > 0$이고 모든 $y$에서 $|f(y)| \le a_0 + b_0|y|$이면, 세 자리 모두에서 $T^* = \infty$이고
   $$
   |u(x, t)| \le \Bigl(M + \frac{a_0}{b_0}\Bigr)e^{b_0t} - \frac{a_0}{b_0}
   $$
   이다.
2. (**유계인 직사각형**) $f$가 유계인 직사각형 $\mathsf{R}$의 면에서 바깥을 향하지 않고 $u_0$의 값이 $\mathsf{R}$에 들면, (가)와 (나)에서, 또 $0 \in \mathsf{R}$이면 (다)에서도, $T^* = \infty$이고 $u$는 $\mathsf{R}$에서 값을 갖는다.
3. (**큰 값에서 줄이는 반응항**) $m = 1$이고 $K \ge 0$이 있어 $|s| \ge K$인 모든 $s$에서 $sf(s) \le 0$이면, 세 자리 모두에서 $T^* = \infty$이고 $|u| \le \max(M, K)$이다.
4. (**한 번에 한 성분씩**) (가)나 (나)라 하고, [[classical-reaction-diffusion-systems|자주 쓰는 반응확산 연립방정식]]의 모형을 본다. $u_0 = (u(\cdot, 0), v(\cdot, 0)) \ge 0$이고 $P = \sup u(\cdot, 0)$, $Q = \sup v(\cdot, 0)$이라 하자.
   - (i) SIR 모형에서는 $T^* = \infty$이고 $0 \le u \le P$, $0 \le v \le Qe^{(\beta P - \gamma)t}$이다.
   - (ii) 슈나켄베르크 모형에서는 $0 \le t < T^*$에서 $u \ge 0$이고 $0 \le v \le Q + bt$이다. $u$의 상계는 이 방법으로 나오지 않는다.
5. (**막히는 곳**)
   - (i) $m = 1$, $f(s) = s^2$이고 $u_0$이 상수 $M > 0$이면 (가)와 (나)에서 $T^* = \frac{1}{M}$이다.
   - (ii) $f$가 준양성이고 모든 $y \ge 0$에서 $\sum_i f_i(y) \le 0$이며 $u_0 \ge 0$이라 하자. (나)에서는 $\int_{\mathsf{B}} \sum_i u_i(x, t)\,dx$가 증가하지 않는다. $d_1 = \cdots = d_m$이면 (가)와 (나)에서 $T^* = \infty$이고 모든 $i$에서 $0 \le u_i \le \sup\sum_j u_{0,j}$이다.
:::

:::english
Let $n, m$ be natural numbers, $f : \mathbb{R}^m \to \mathbb{R}^m$ locally Lipschitz, $d_1, \dots, d_m > 0$, and consider $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$, $1 \le i \le m$. The solution $u$, its initial value $u_0$ and the maximal existence time $T^*$ belong to one of the three settings of the item on invariant rectangles: (가) $\mathbb{R}^n$, (나) a box with the Neumann condition, (다) a bounded domain with boundary value $0$. Let $|y| = \max_i |y_i|$ and $|u_0| \le M$. By the blow-up alternative, $T^* = \infty$ as soon as $|u|$ is bounded on every finite time interval. Such a bound is sought in the following order.

- **When it applies.** All $d_i$ are positive and the initial value is bounded. Equations with some $d_i = 0$ are outside the existence theorems of this course.
- **Step 1.** See whether $|f(y)|$ is bounded by a linear function of $|y|$. If so, (1) finishes.
- **Step 2.** Look for a bounded rectangle that contains the initial values and on whose faces $f$ does not point outward. If there is one, (2) finishes. For a single equation only the sign for large $|s|$ matters, as in (3).
- **Step 3.** If $f$ is quasi-positive, obtain nonnegativity first and use it to find a component that can be bounded without the others. Insert its bound into the next equation. (4) is the model case.
- **Step 4.** If the reaction terms have sum $\le 0$ and all diffusion coefficients are equal, look at the sum of the components ((5)(ii)).
- **When it fails.** When the reaction really causes blow-up ((5)(i)). Also, if the remaining equation still grows faster than linearly after inserting the bounds, or if the reaction terms have sum $\le 0$ but the diffusion coefficients differ, these four methods give no conclusion. No conclusion does not mean that the solution blows up.

The following hold.

1. (**Linear growth**) If $a_0 \ge 0$, $b_0 > 0$ and $|f(y)| \le a_0 + b_0|y|$ for all $y$, then in all three settings $T^* = \infty$ and $|u(x, t)| \le (M + \frac{a_0}{b_0})e^{b_0t} - \frac{a_0}{b_0}$.
2. (**A bounded rectangle**) If $f$ does not point outward on the faces of a bounded rectangle $\mathsf{R}$ and $u_0$ has values in $\mathsf{R}$, then in (가) and (나), and in (다) if $0 \in \mathsf{R}$, we have $T^* = \infty$ and $u$ has values in $\mathsf{R}$.
3. (**Reaction terms that decrease large values**) If $m = 1$ and for some $K \ge 0$ we have $sf(s) \le 0$ for all $|s| \ge K$, then in all three settings $T^* = \infty$ and $|u| \le \max(M, K)$.
4. (**One component at a time**) In (가) or (나), consider models of the item on classical systems. Let $u_0 = (u(\cdot, 0), v(\cdot, 0)) \ge 0$, $P = \sup u(\cdot, 0)$, $Q = \sup v(\cdot, 0)$. (i) For the SIR model $T^* = \infty$, $0 \le u \le P$ and $0 \le v \le Qe^{(\beta P - \gamma)t}$. (ii) For the Schnakenberg model $u \ge 0$ and $0 \le v \le Q + bt$ for $0 \le t < T^*$. This method gives no bound for $u$.
5. (**Where it stops**) (i) If $m = 1$, $f(s) = s^2$ and $u_0$ is the constant $M > 0$, then $T^* = \frac{1}{M}$ in (가) and (나). (ii) Let $f$ be quasi-positive, $\sum_i f_i(y) \le 0$ for all $y \ge 0$, and $u_0 \ge 0$. In (나), $\int_{\mathsf{B}} \sum_i u_i(x, t)\,dx$ does not increase. If $d_1 = \cdots = d_m$, then in (가) and (나) $T^* = \infty$ and $0 \le u_i \le \sup\sum_j u_{0,j}$ for all $i$.
:::

## 직관

짧은 시간의 해는 언제나 있습니다. 그 해가 끝나는 길은 하나뿐입니다. 어딘가에서 값이 한없이 커지는 것입니다. 그래서 모든 시간의 존재를 묻는 일은 해의 크기를 묻는 일로 바뀝니다. 크기를 얼마로 눌러도 되고, 그 어림이 시간이 갈수록 나빠져도 됩니다. 유한한 시간마다 유한하기만 하면 됩니다.

네 방법은 값이 커지는 것을 막는 까닭이 서로 다릅니다. 첫째는 반응이 느려서 커지더라도 지수함수보다 빨리 커지지 못합니다. 둘째와 셋째는 둘레에서 반응이 안쪽으로 밀어 줍니다. 넷째는 재료가 정해져 있어서 하나를 누르면 그것을 먹고 자라는 것도 눌립니다.

## 왜 올바른가

:::idea
모두 비교이다. 한 성분의 방정식에서 이미 아는 상계를 쓰면 그 성분은 더 단순한 방정식의 아랫해가 되고, 그 방정식의 공간에 따르지 않는 해와 견준다.
:::

:::hint
SIR 모형에서는 $v \ge 0$을 먼저 얻고, 그러면 $u$가 열방정식의 아랫해이다. 그다음 $\beta uv \le \beta Pv$를 쓴다.
:::

:::proof
(나)의 해는 [[reflection-method-for-reaction-diffusion|반사법]]의 (1)에 의해 $\mathbb{R}^n$에서 처음 값이 $u_0^\sharp$인 해의 제한이고 $u_0^\sharp$의 값은 $u_0$의 값이므로, 적분에 대한 말이 아니면 (가)만 보이면 된다.

**1의 증명.** $y(t) = (M + \frac{a_0}{b_0})e^{b_0t} - \frac{a_0}{b_0}$은 $[0, \infty)$에서 $y' = a_0 + b_0y$, $y(0) = M$의 해이다. 최대 존재 시각과 폭발의 양자택일의 (3)을 $g(s) = a_0 + b_0s$로 쓴다. (다)에서는 [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]의 (3)에 의해 그 (3)이 성립한다.

**2의 증명.** 지켜지는 직사각형과 음이 아닌 해의 (1)과 (2)이다.

**3의 증명.** $L = \max(M, K)$라 하자. $L > 0$이면 $f(L) \le 0 \le f(-L)$이다. $L = 0$이면 $K = 0$이므로 $s > 0$에서 $f(s) \le 0$, $s < 0$에서 $f(s) \ge 0$이고 연속이므로 $f(0) = 0$이다. 어느 경우에나 $f$는 $[-L, L]$의 면에서 바깥을 향하지 않고, $[-L, L]$은 $0$과 $u_0$의 값을 품는다. (2)를 쓴다.

**4의 증명.** 두 모형의 반응항은 준양성이므로(자주 쓰는 반응확산 연립방정식의 (2)) 지켜지는 직사각형과 음이 아닌 해의 (3)에 의해 $u, v \ge 0$이다. $0 < T < T^*$라 하자. $[0, T]$에서 $u$와 $v$는 유계이다.

(i) $\partial_tu = d_1\operatorname{lap} u - \beta uv \le d_1\operatorname{lap} u$이고 상수 $P$는 열방정식의 해이므로 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (5)에 의해 $u \le P$이다. $v \ge 0$이므로
$$
\begin{aligned}
\partial_tv &= d_2\operatorname{lap} v + \beta uv - \gamma v \\
&\le d_2\operatorname{lap} v + (\beta P - \gamma)v
\end{aligned}
$$
이다. $Qe^{(\beta P - \gamma)t}$는 $\partial_tw = d_2\operatorname{lap} w + (\beta P - \gamma)w$의 해이므로 같은 (5)에 의해 $v \le Qe^{(\beta P - \gamma)t}$이다. $T^* < \infty$라면 두 상계가 $[0, T^*)$에서 유계이므로 폭발의 양자택일에 어긋난다.

(ii) $\partial_tv = d_2\operatorname{lap} v + b - u^2v \le d_2\operatorname{lap} v + b$이고 $Q + bt$는 $\partial_tw = d_2\operatorname{lap} w + b$의 해이므로 $v \le Q + bt$이다. 이 상계를 첫 방정식에 넣으면 $\partial_tu \le d_1\operatorname{lap} u + a - u + (Q + bt)u^2$을 얻는다. $b > 0$이므로 $t > 0$에서 오른쪽은 $u$에 대하여 이차로 자라고, 견줄 상미분방정식의 해가 유한한 시각에 폭발할 수 있다. 그래서 이 방법은 여기서 멈춘다. 슈나켄베르크 모형의 $T^*$가 언제나 $\infty$인지는 이 강의에서 정하지 않는다.

**5의 증명.** (i) $0 \le t < \frac{1}{M}$에서 $\frac{M}{1 - Mt}$은 유계인 시간마다 고전적 해이고 처음 값이 $M$이므로 [[maximal-solutions-of-reaction-diffusion-equations|최대 해]]와 같다. 유일성 때문이다. $t \to \frac{1}{M}$이면 $\infty$로 간다.

(ii) 지켜지는 직사각형과 음이 아닌 해의 (3)에 의해 $u \ge 0$이다. (나)에서는 반사법의 (4)에 의해 적분의 도함수가 $\int_{\mathsf{B}} \sum_i f_i(u) \le 0$이다. 확산계수가 모두 $d$이면 $w = \sum_i u_i$는 $\partial_tw \le d\operatorname{lap} w$를 만족하므로 비교 원리의 (5)에 의해 $w \le \sup w(\cdot, 0)$이다. $0 \le u_i \le w$이므로 $u$는 유계이고 $T^* = \infty$이다.
:::

## 예시와 반례

:::example[차례로 시험하기]
다음 반응항을 첫째 단계부터 시험해 봅시다.

- $f(s) = \sin s$. $|\sin s| \le 1$이므로 $|f(s)| \le 1 + b_0|s|$가 모든 $b_0 > 0$에서 성립하고 (1)로 끝납니다. $b_0 \to 0$으로 보내면 $|u| \le M + t$입니다.
- $f(s) = s - s^3$. 일차로 눌리지 않지만 $|s| \ge 1$이면 $sf(s) = s^2(1 - s^2) \le 0$이므로 (3)에 의해 $|u| \le \max(M, 1)$입니다.
- $f(s) = s^2 - s^3$. $s \ge 1$이면 $f(s) \le 0$이지만, $s < 0$이면 $f(s) > 0$이므로 역시 $|s| \ge 1$에서 $sf(s) \le 0$입니다. $s^2$이 있어도 더 센 $-s^3$이 막습니다.
- $f(s) = s^2$. 모든 단계가 실패하고, 실제로 폭발합니다.
:::

:::example[전염병의 크기를 미리 말하기]
SIR 모형에서 $\beta = 2$, $\gamma = 1$이고 어디에서나 처음에 $u \le 1$, $v \le 0.01$이라 합시다. (4)에 의해 $v \le 0.01e^{t}$입니다. $t = 3$이면 $0.01e^3 \approx 0.201$입니다. 이 어림은 시간이 갈수록 쓸모가 없어지지만, 해가 모든 시각에 있다는 데에는 충분합니다.

확산계수가 같으면 더 나은 것을 말할 수 있습니다. $f_1 + f_2 = -\gamma v \le 0$이므로 (5)의 (ii)에 의해 모든 시각에 $u + v \le 1.01$입니다.
:::

:::counterexample[전체의 양이 유한하다고 값이 유한한 것은 아니다]
길이가 $1$인 구간에서 적분이 모두 $1$인 함수의 최댓값은 얼마든지 클 수 있습니다. 폭이 $\frac{1}{k}$이고 높이가 $2k$인 삼각형을 보십시오. 그래서 (5)의 (ii)의 첫 문장만으로는 $T^* = \infty$를 얻지 못합니다. 확산계수가 같을 때 결론이 나온 것은 적분이 아니라 합 $w$ 자체가 비교 원리를 만족했기 때문입니다. 계수가 다르면 $\sum_i d_i\operatorname{lap} u_i$를 $w$의 라플라시안으로 쓸 수 없습니다.
:::

## 확인 질문

:::check[SIR 모형에서 차례를 바꾸어 $v$를 먼저 누르려고 하면 왜 안 됩니까?]
$v$의 방정식에는 $\beta uv$가 더해져 있고, $u$의 상계를 모르면 이 항의 크기를 말할 수 없습니다. $u$의 방정식에서는 얽힌 항 $-\beta uv$가 줄이는 쪽이므로 $v \ge 0$만 알면 $v$의 크기를 몰라도 버릴 수 있습니다. 얽힌 항의 부호가 맞는 성분부터 시작해야 합니다.
:::

:::check[경쟁 모형은 어느 단계에서 끝납니까?]
첫째 단계에서는 $u^2$ 때문에 실패합니다. 둘째 단계에서 끝납니다. $K_1$, $K_2$를 $1$과 처음 값의 상한보다 크게 잡으면 $[0, K_1] \times [0, K_2]$가 지켜지기 때문입니다. 셋째 단계로도 됩니다. $f_1 \le u(1 - u)$에서 $u$가 눌리고, $v$도 그렇습니다.
:::
