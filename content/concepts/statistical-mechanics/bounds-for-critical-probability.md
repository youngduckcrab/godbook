---
title: 임계 확률의 범위
title_en: Bounds for the Critical Probability
aliases: [임계 확률의 하한, 임계 확률의 상한, 스며들기의 페이얼스 논증, bounds on the critical probability, path counting, Peierls argument for percolation]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 원점에서 나가는 경로의 개수를 세어 임계 확률이 1/(2d − 1) 이상임을 보이고, 유한한 덩어리를 둘러싸는 닫힌 변의 윤곽을 세어 2차원 이상에서 임계 확률이 3/4 이하임을 보인다. 그래서 2차원 이상의 격자에서는 스며들지 않는 p 와 스며드는 p 가 모두 있다.
requires: [bernoulli-percolation, percolation-probability-and-critical-point, even-edge-sets-in-a-box, counting-closed-contours, geometric-sequence-limit, geometric-series, limits-preserve-inequalities, limit-of-sum-and-product, sum-over-a-finite-set, set-algebra-probability, upper-bound-and-supremum, components-of-a-graph, mathematical-induction, walk-and-path-in-a-graph]
proof: full
sources:
  - ref: duminil-copin-sixty-years-percolation
    loc: "1.1절, p.2 의 첫 문단과 둘째 문단"
    checked: original
    note: "첫 문단은 길이 n 인 자기회피 경로가 (2d)^n 개보다 적다는 것으로 원점이 거리 n 과 이어질 확률이 (2dp)^n 보다 작다고 하고, p 가 1/(2d) 보다 작으면 θ(p) = 0 이라고 결론짓는다. 여기서는 온 길로 바로 되돌아가지 않는다는 것까지 써서 1/(2d − 1) 을 얻는다. 둘째 문단은 d 가 2 이상이고 p 가 1 에 가까우면 θ(p) 가 양수라는 것을 페이얼스 논증으로 보일 수 있다고 하고 증명을 독자에게 맡긴다. 여기서는 (2)로 증명한다."
  - ref: duminil-copin-tassion-percolation-zd
    loc: "1절, Remark 4, p.3"
    checked: original
    note: "출처는 원점 하나로 된 집합의 양이 2dp 라는 것에서 p_c 가 1/(2d) 이상이라고 적는다. (1)의 하한은 이것보다 크거나 같다."
  - ref: bollobas-riordan-harris-kesten
    loc: "1절 Introduction, p.2, 6절의 Lemma 12 아래의 문단, p.13"
    checked: original
    note: "1절은 평면 격자에서 임계 확률이 0 과 1 사이에 있다는 것을 쉽게 알 수 있다고 적고, Hammersley 의 결과에서 0.35 와 0.65 사이라는 것이 나온다고 적는다. 6절은 원점을 둘러싸는 길이 ℓ 인 쌍대 격자의 사이클이 ℓ3^ℓ 개 이하라는 것을 이웃한 변이 독립이 아닌 모형에 쓴다. (2)의 증명도 원점을 둘러싸는 닫힌 둘레를 센다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$\Lambda_n$, $S_n$, $\{0 \leftrightarrow S_n\}$은 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, $\theta_{d,n}(p)$, $\theta_d(p)$, 임계 확률 $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. $d$는 자연수이고 $0 \le p \le 1$이다.

1. (아래쪽) 모든 자연수 $n$에서
   $$
   \theta_{d,n}(p) \le 2d(2d - 1)^{n-1} p^n
   $$
   이다. 따라서 $(2d - 1)p < 1$이면 $\theta_d(p) = 0$이고, $p_c(d) \ge \dfrac{1}{2d - 1}$이다.
2. (위쪽) $q = 1 - p$이고 $9q^2 < 1$이면
   $$
   \theta_2(p) \ge 1 - \Bigl(\frac{3q^2}{1 - 9q^2}\Bigr)^2
   $$
   이다. 특히 $\theta_2\bigl(\frac{3}{4}\bigr) \ge \frac{40}{49}$이다.
3. (범위) $d \ge 2$이면 $\dfrac{1}{2d - 1} \le p_c(d) \le \dfrac{3}{4}$이다. 따라서 $d \ge 2$이면 $0 < p_c(d) < 1$이다.
:::

:::english
The sets $\Lambda_n$, $S_n$ and the event $\{0 \leftrightarrow S_n\}$ are those of the entry on Bernoulli percolation; $\theta_{d,n}(p)$, $\theta_d(p)$ and the critical probability $p_c(d)$ are those of the entry on the percolation probability and the critical point. Here $d$ is a natural number and $0 \le p \le 1$.

1. (From below) For every natural number $n$,
   $$
   \theta_{d,n}(p) \le 2d(2d - 1)^{n-1} p^n.
   $$
   Hence $\theta_d(p) = 0$ if $(2d - 1)p < 1$, and $p_c(d) \ge \dfrac{1}{2d - 1}$.
2. (From above) If $q = 1 - p$ and $9q^2 < 1$, then
   $$
   \theta_2(p) \ge 1 - \Bigl(\frac{3q^2}{1 - 9q^2}\Bigr)^2.
   $$
   In particular $\theta_2\bigl(\frac{3}{4}\bigr) \ge \frac{40}{49}$.
3. (The range) If $d \ge 2$, then $\dfrac{1}{2d - 1} \le p_c(d) \le \dfrac{3}{4}$. Hence $0 < p_c(d) < 1$ if $d \ge 2$.
:::

## 직관

멀리 가려면 긴 경로 하나가 통째로 열려 있어야 합니다. 길이 $n$인 경로 하나가 열릴 확률은 $p^n$이고, 원점에서 나가는 경로의 수는 갈림길마다 많아야 $2d - 1$배씩 늘어납니다. $(2d - 1)p$가 $1$보다 작으면 경로가 늘어나는 것보다 확률이 줄어드는 것이 빨라 멀리 갈 수 없습니다.

반대쪽은 갇힌다는 것이 어떤 뜻인지를 봅니다. 평면에서 물이 유한한 곳에 갇히면, 그 둘레를 닫힌 변들이 한 바퀴 막고 있습니다. 둘레의 길이가 $\ell$이면 막는 확률은 $(1 - p)^\ell$이고, 원점을 둘러싸는 둘레의 수는 대략 $3^\ell$로 늘어납니다. $1 - p$가 $\frac{1}{3}$보다 충분히 작으면 막는 둘레가 있을 확률이 $1$보다 작습니다. 두 셈은 같은 생각을 경로와 둘레에 한 번씩 쓴 것입니다.

경로를 셀 때 서로 겹치는 경로를 모두 따로 더하므로 이 범위는 넉넉합니다. $d = 2$에서 얻는 것은 $\frac{1}{3} \le p_c(2) \le \frac{3}{4}$입니다.

## 증명

:::idea
위쪽은 $\Lambda_n$의 점을 더 큰 상자의 면으로 본다. 원점의 덩어리는 면의 집합이고, 그 둘레는 닫힌 변만 가로지르는 짝수 변 집합이다.
:::

:::hint
$0 \leftrightarrow S_n$이면 $0$에서 나가는 길이 $n$인 열린 경로가 있습니다. 그런 경로의 개수를 첫 변부터 세어 봅니다.
:::

:::hint
$0$이 $S_n$과 이어지지 않으면 $\Lambda_n$ 안의 원점의 덩어리는 $S_n$과 만나지 않습니다. 이 덩어리를 면의 집합 $A$로 보고 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (5)로 원점을 둘러싸는 닫힌 윤곽을 찾습니다.
:::

:::proof
**(1)** $0 \leftrightarrow S_n$이라 하자. 베르누이 스며들기의 (4)의 (i)에 의해 $0$에서 $S_n$의 점으로 가는 $\Lambda_n$ 안의 열린 경로 $w$가 있다. 한 걸음에 $\|\cdot\|_\infty$는 $1$보다 많이 늘지 않으므로 $w$의 길이는 $n$ 이상이고, 처음 $n$걸음은 $0$에서 시작하는 길이 $n$인 열린 경로이다. $0$에서 시작하는 길이 $n$인 경로의 개수를 $N_n$이라 하자. $N_1 = 2d$이다. 길이 $n + 1$인 경로의 처음 $n$걸음은 길이 $n$인 경로이고, 단사이므로 마지막 점은 $w(n)$의 이웃 $2d$개 가운데 $w(n - 1)$이 아닌 것이다. 따라서 $N_{n+1} \le (2d - 1)N_n$이고, 귀납하면 $N_n \le 2d(2d - 1)^{n-1}$이다. 경로 하나가 지나는 변은 서로 다른 $n$개이므로([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)) 모두 열려 있을 확률은 $p^n$이다. 합집합의 확률은 확률의 합 이하이므로 부등식을 얻는다. $(2d - 1)p < 1$이면 오른쪽은 $2dp\,\bigl((2d - 1)p\bigr)^{n-1}$이고 $0$으로 수렴하므로 $\theta_d(p) = 0$이다. $p < \frac{1}{2d-1}$인 $[0, 1]$의 모든 $p$에서 $\theta_d(p) = 0$이므로 $p_c(d) \ge \frac{1}{2d - 1}$이다.

**(2)** $n$을 자연수라 하고 $N = 2n + 1$로 둔다. 상자 격자 그래프 $G_{N,N}$의 면의 집합 $F = \{1, \dots, N\} \times \{1, \dots, N\}$에서 $\mathbb{Z}^2$의 $\Lambda_n$으로 가는 전단사 $\tau(i, j) = (i - n - 1, j - n - 1)$을 쓴다. 상자의 짝수 변 집합과 면의 (1)의 (ii)에 의해, 양쪽 면이 $f$, $g \in F$인 $G_{N,N}$의 변은 $\tau(f)$와 $\tau(g)$가 이웃일 때 정확히 하나 있다. 이 변을 $\Lambda_n$ 안의 변 $\{\tau(f), \tau(g)\}$와 짝지으면, 양쪽 면이 모두 $F$에 드는 $G_{N,N}$의 변 전체와 $\Lambda_n$ 안의 변 전체 사이의 전단사가 된다. $G_{N,N}$의 변 $c$의 짝을 $c^\ast$로 쓴다.

$0$이 $\Lambda_n$ 안에서 $S_n$과 이어지지 않는 배열을 생각하자. $\Lambda_n$ 안에서 $0$과 이어지는 점 전체를 $\tau(A)$라 하면 $A \subseteq F$이고 $o = \tau^{-1}(0) \in A$이다. $\tau(A)$는 $S_n$과 만나지 않으므로 $A$의 면은 $2 \le i, j \le N - 1$을 만족하고, 따라서 $A$의 면의 네 이웃은 모두 $F$에 든다. 그러므로 $D(A)$의 변은 모두 양쪽 면이 $F$에 들고, 그 짝은 양 끝 가운데 하나만 $\tau(A)$에 드는 변이다. 그런 변이 열려 있으면 다른 끝도 $0$과 이어지므로, $D(A)$의 변의 짝은 모두 닫혀 있다. $o \in A$이므로 상자의 짝수 변 집합과 면의 (5)에 의해 $\gamma \subseteq D(A)$이고 $o \in A_\gamma$인 닫힌 윤곽 $\gamma$가 있다.

따라서 $\{0 \leftrightarrow S_n\}$이 일어나지 않으면, $o$를 둘러싸고 모든 변이 짝을 갖는 닫힌 윤곽 $\gamma$ 가운데 짝이 모두 닫혀 있는 것이 있다. 정해진 $\gamma$의 짝 $|\gamma|$개가 모두 닫혀 있을 확률은 $q^{|\gamma|}$이다. 닫힌 윤곽은 유한 개이므로 길이가 $2K$를 넘지 않는 $K \ge 2$가 있고, [[counting-closed-contours|닫힌 윤곽의 개수]]의 (1), (2)에 의해
$$
\begin{aligned}
1 - \theta_{2,n}(p) &\le \sum_{k=2}^{K} (k - 1)\,3^{2k-2} q^{2k} \\
&= \frac{1}{9} \sum_{k=2}^{K} (k - 1) x^k
\end{aligned}
$$
이다. 여기서 $x = 9q^2$이다. $T = \sum_{k=2}^{K} (k - 1)x^k$이라 하면 $xT$의 $x^k$의 계수는 $3 \le k \le K$에서 $k - 2$이므로
$$
\begin{aligned}
(1 - x)T &= \sum_{k=2}^{K} x^k - (K - 1)x^{K+1} \\
&\le \frac{x^2}{1 - x}
\end{aligned}
$$
이다. 마지막은 $0 \le x < 1$인 [[geometric-series|등비급수]]의 부분합이 급수의 합 이하라는 것이다. 따라서 $1 - \theta_{2,n}(p) \le \frac{x^2}{9(1 - x)^2} = \bigl(\frac{3q^2}{1 - 9q^2}\bigr)^2$이다. 오른쪽이 $n$과 관계없으므로 $n$을 키우면 (2)의 부등식을 얻는다. $q = \frac{1}{4}$이면 $3q^2 = \frac{3}{16}$, $1 - 9q^2 = \frac{7}{16}$이고 제곱은 $\frac{9}{49}$이다.

**(3)** 아래쪽은 (1)이다. (2)에서 $\theta_2\bigl(\frac{3}{4}\bigr) > 0$이고 스며들 확률과 임계점의 (4)에 의해 $\theta_d\bigl(\frac{3}{4}\bigr) \ge \theta_2\bigl(\frac{3}{4}\bigr) > 0$이다. $\theta_d$는 단조증가하므로 $\theta_d(p) = 0$인 $p$는 모두 $\frac{3}{4}$보다 작고, 그 상한은 $\frac{3}{4}$ 이하이다.
:::

## 예시와 반례

:::example[3차원의 p = 1/6]
$d = 3$, $p = \frac{1}{6}$이면 $(2d - 1)p = \frac{5}{6} < 1$이라 $\theta_3\bigl(\frac{1}{6}\bigr) = 0$입니다. $n = 20$이면 (1)의 상계는 $6 \cdot 5^{19} \cdot 6^{-20} = \left(\frac{5}{6}\right)^{19}$, 곧 약 $0.031$입니다.
:::

:::example[원점 하나를 막는 가장 짧은 윤곽]
원점의 덩어리가 $\{0\}$이면 원점에 붙은 네 변이 닫혀 있고, 이들과 짝인 네 변은 원점을 뜻하는 면의 네 변입니다. 길이가 $4$인 닫힌 윤곽 가운데 이 면을 둘러싸는 것은 이것 하나입니다. (2)의 합에서 $k = 2$인 항은 $1 \cdot 9 q^4$으로, 실제의 $q^4$보다 아홉 배 크게 셉니다.
:::

:::counterexample[1차원에는 위쪽 어림이 없다]
$d = 1$이면 $p_c(1) = 1$이라 (3)의 위쪽 어림이 성립하지 않습니다. 직선에서는 점 두 곳을 끊기만 하면 원점이 갇히므로, 갇히는 데 드는 닫힌 변의 수가 $2$로 정해져 있고 멀리서 끊는 방법은 끝없이 많습니다.
:::

## 확인 질문

:::check[d = 1 에서 (1)의 부등식은 무엇을 말하나요?]
$\theta_{1,n}(p) \le 2p^n$입니다. 정확한 값 $1 - (1 - p^n)^2 = 2p^n - p^{2n}$과 견주면 $p^{2n}$만큼 큽니다.
:::

:::check[(2)의 하한이 0 보다 큰 것은 q 가 어떤 범위일 때일까요?]
$3q^2 < 1 - 9q^2$, 곧 $q^2 < \frac{1}{12}$일 때입니다. $q < 0.288$이면 이 조건이 성립하므로, 이 논증만으로도 $p_c(2)$가 $0.712$ 이하라는 것까지 얻습니다.
:::
