---
title: 자기쌍대인 직사각형과 임계 확률의 상한
title_en: Self-Dual Rectangles and the Upper Bound for the Critical Probability
aliases: [자기쌍대성, 건널 확률 1/2, 평면 격자의 임계 확률의 상한, self-duality, crossing probability one half, critical probability at most one half]
kind: corollary
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 변이 열릴 확률이 1/2 이면 가로가 세로보다 한 칸 긴 직사각형을 가로로 건널 확률은 크기와 관계없이 정확히 1/2 이다. 임계 확률의 아래에서는 이런 확률이 0 으로 가야 하므로 평면 격자의 임계 확률은 1/2 이하이다.
requires: [rectangle-crossing-duality, percolation-mean-field-lower-bound, bernoulli-percolation, percolation-probability-and-critical-point, limits-of-exponential-logarithm-and-powers, limits-preserve-inequalities, bounds-for-critical-probability]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "3절, Corollary 5, p.6"
    checked: original
    note: "(2)가 출처의 것이다. 출처는 (2)가 임계 확률이 1/2 인 까닭이지만 엄밀하게 끌어내는 일은 쉽지 않다고 덧붙인다."
  - ref: duminil-copin-tassion-percolation-zd
    loc: "Remark 6, p.3"
    checked: original
    note: "평면 격자에서 p_c 가 1/2 이하라는 것이 임계점 아래의 지수 감소에서 나온다고 적는다. 출처는 그 까닭을 더 적지 않는다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.1절, 식 (2.1), p.20, Corollary 2.2 다음의 글, p.22–23"
    checked: original
    note: "(2)의 앞부분이 (2.1)이다. (3)의 증명도 출처의 것과 같다. 출처는 임계 확률보다 작은 p 에서 건너기의 확률을 한쪽 변의 점마다 멀리 이어질 확률을 더한 것으로 어림하고, 지수 감소에 의해 이 확률이 0 으로 간다는 것을 (2.1)과 견준다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$R(a, b)$와 가로 건너기의 사건 $\mathrm{LR}(a, b)$는 [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 것이고, $P_p$는 [[bernoulli-percolation|베르누이 스며들기]], $\theta_{d,n}$과 $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. $a$, $a'$, $b$, $b'$, $n$은 $0$ 이상인 정수이고 $0 \le p \le 1$이다.

1. (크기와 단조성) $a \le a'$, $b \le b'$이면
   $$
   \begin{aligned}
   P_p\bigl(\mathrm{LR}(a', b)\bigr) &\le P_p\bigl(\mathrm{LR}(a, b)\bigr) \\
   &\le P_p\bigl(\mathrm{LR}(a, b')\bigr)
   \end{aligned}
   $$
   이다.
2. (자기쌍대) $P_{1/2}\bigl(\mathrm{LR}(n + 1, n)\bigr) = \frac{1}{2}$이고 $P_{1/2}\bigl(\mathrm{LR}(n, n)\bigr) \ge \frac{1}{2}$이다.
3. (상한) $\theta_{2,n+1}\bigl(\frac{1}{2}\bigr) \ge \dfrac{1}{2(n + 1)}$이고, 따라서 $p_c(2) \le \frac{1}{2}$이다.
:::

:::english
The rectangle $R(a, b)$ and the event $\mathrm{LR}(a, b)$ of a left–right crossing are those of the entry on duality for rectangle crossings; $P_p$ is that of the entry on Bernoulli percolation, and $\theta_{d,n}$, $p_c(d)$ are those of the entry on the percolation probability and the critical point. Here $a$, $a'$, $b$, $b'$, $n$ are integers $\ge 0$ and $0 \le p \le 1$.

1. (Monotonicity in the size) If $a \le a'$ and $b \le b'$, then
   $$
   \begin{aligned}
   P_p\bigl(\mathrm{LR}(a', b)\bigr) &\le P_p\bigl(\mathrm{LR}(a, b)\bigr) \\
   &\le P_p\bigl(\mathrm{LR}(a, b')\bigr).
   \end{aligned}
   $$
2. (Self-duality) $P_{1/2}\bigl(\mathrm{LR}(n + 1, n)\bigr) = \frac{1}{2}$ and $P_{1/2}\bigl(\mathrm{LR}(n, n)\bigr) \ge \frac{1}{2}$.
3. (Upper bound) $\theta_{2,n+1}\bigl(\frac{1}{2}\bigr) \ge \dfrac{1}{2(n + 1)}$, and hence $p_c(2) \le \frac{1}{2}$.
:::

## 직관

동전이 공정하면 열린 변과 닫힌 변은 이름만 다릅니다. 가로가 한 칸 긴 직사각형에서는 열린 변으로 가로로 건너는 일과 닫힌 틈으로 세로로 건너는 일이 돌려 놓으면 똑같은 일입니다. 둘 중 정확히 하나가 일어나므로 확률은 반반입니다. 직사각형이 아무리 커도 그렇습니다.

만약 $\frac{1}{2}$이 임계 확률보다 작다면 멀리 갈 확률은 지수의 빠르기로 줄어야 합니다. 그러면 큰 직사각형을 건너는 일은 거의 일어나지 않아야 하는데, 실제로는 늘 반반입니다. 그래서 $\frac{1}{2}$은 임계 확률보다 작을 수 없습니다.

거꾸로 $\frac{1}{2}$이 임계 확률보다 클 수 없다는 것은 이 셈만으로는 나오지 않습니다. 큰 정사각형을 반반의 확률로 건넌다고 해서 끝없이 이어진 길이 없다고 말할 수는 없기 때문입니다.

## 증명

:::idea
쌍대성의 등식에서 두 직사각형이 같은 크기가 되도록 $a$와 $b$를 고른다.
:::

:::hint
$\mathrm{LR}(n + 1, n)$이 일어나면 왼쪽 변의 점 $n + 1$개 가운데 하나가 거리 $n + 1$만큼 떨어진 점과 이어집니다.
:::

:::proof
**(1)** $R(a', b)$의 가로 건너기를 첫째 좌표가 $0$인 점에서 시작해 처음으로 $a$가 되는 점까지만 따라가면 $R(a, b)$의 가로 건너기이다. $R(a, b)$의 가로 건너기는 $R(a, b')$의 가로 건너기이기도 하다. 확률의 단조성으로 두 부등식을 얻는다.

**(2)** 직사각형 건너기의 쌍대성의 (2)에 $a = n + 1$, $b = n$, $p = \frac{1}{2}$을 넣으면 $b + 1 = n + 1$, $a - 1 = n$이므로 $2P_{1/2}(\mathrm{LR}(n + 1, n)) = 1$이다. (1)에 의해 $P_{1/2}(\mathrm{LR}(n, n)) \ge P_{1/2}(\mathrm{LR}(n + 1, n)) = \frac{1}{2}$이다.

**(3)** $\mathrm{LR}(n + 1, n)$이 일어나면 $0 \le j \le n$인 어떤 $j$에서 $x = (0, j)$가 첫째 좌표가 $n + 1$인 점과 이어진다. 이 점은 $x + \Lambda_n$에 들지 않으므로 베르누이 스며들기의 (5)의 (i), (ii)에 의해 $x \leftrightarrow x + S_{n+1}$이고 그 확률은 $\theta_{2,n+1}\bigl(\frac{1}{2}\bigr)$이다. $j$는 $n + 1$가지이므로 (2)에 의해
$$
\begin{aligned}
\frac{1}{2} &= P_{1/2}\bigl(\mathrm{LR}(n + 1, n)\bigr) \\
&\le (n + 1)\,\theta_{2,n+1}\bigl(\tfrac{1}{2}\bigr)
\end{aligned}
$$
이다. $\frac{1}{2} < p_c(2)$라 하자. [[percolation-mean-field-lower-bound|임계점 위의 하한과 두 임계점의 일치]]의 (3)에 의해 모든 $n$에서 $\theta_{2,n+1}\bigl(\frac{1}{2}\bigr) \le \exp(-c(n + 1))$인 양수 $c$가 있다. 그러면 모든 $n$에서 $\frac{1}{2} \le (n + 1)\exp(-c(n + 1))$이다. 오른쪽은 $n$이 커지면 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) 모순이다. 따라서 $p_c(2) \le \frac{1}{2}$이다.
:::

## 예시와 반례

:::example[가장 작은 두 경우]
$n = 0$이면 $R(1, 0)$은 변 하나이고 건널 확률은 $\frac{1}{2}$입니다. $n = 1$이면 $R(2, 1)$에는 변이 $7$개 있고, 배열 $128$개 가운데 $64$개에서 가로 건너기가 있습니다. $R(1, 1)$을 건널 확률은 $\frac{3}{4}$입니다.
:::

:::counterexample[p 가 1/2 이 아니면]
$p = \frac{1}{4}$이면 $P_p(\mathrm{LR}(1, 0)) = \frac{1}{4}$이고, 큰 직사각형에서는 훨씬 작습니다. [[bounds-for-critical-probability|임계 확률의 범위]]의 (1)에서 $\theta_{2,n}(p) \le \frac{4}{3}\left(\frac{3}{4}\right)^n$이고, $\mathrm{LR}(n + 1, n)$의 확률은 그 $n + 1$배를 넘지 못해 $0$으로 갑니다. (2)의 등식은 이 $p$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[P(LR(n, n + 1)) 은 p = 1/2 에서 얼마보다 큰가요?]
(1)에 의해 $P_{1/2}(\mathrm{LR}(n, n + 1)) \ge P_{1/2}(\mathrm{LR}(n, n)) \ge \frac{1}{2}$입니다. 세로로 넓어지고 가로로 짧아지면 건너기가 쉬워집니다.
:::

:::check[(3)에서 얻은 θ 의 하한은 스며들 확률이 양수라는 것을 뜻하나요?]
아닙니다. $\frac{1}{2(n + 1)}$은 $n$이 커지면 $0$으로 갑니다. 이 하한은 줄어드는 빠르기가 지수보다 느리다는 것만 말합니다.
:::
