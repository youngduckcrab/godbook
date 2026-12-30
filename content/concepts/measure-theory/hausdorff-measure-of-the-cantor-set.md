---
title: 칸토어의 삼분 집합의 측도는 1
title_en: The Hausdorff Measure of the Cantor Ternary Set Is 1
aliases: [칸토어의 삼분 집합의 하우스도르프 측도, 칸토어의 삼분 집합의 하우스도르프 차원, Hausdorff dimension of the Cantor set]
kind: theorem
field: measure-theory
msc: ["28A78", "28A80"]
level: undergrad
summary: "s = ln 2/ln 3 일 때 칸토어의 삼분 집합의 s차원 하우스도르프 측도가 정확히 1이고 하우스도르프 차원이 s임을 증명한다. 닫힌구간 하나에 드는 m단계 구간의 비율이 구간의 길이의 s제곱을 넘지 못한다는 부등식을 귀납법으로 보이는 것이 핵심이다."
requires: [set, subset, function, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, order-properties-of-reals, maximum-of-finite-set, interval, natural-logarithm, real-power, geometric-sequence-limit, convex-function, convexity-by-derivatives, open-set-in-metric-space, closed-set, compact-space, closed-subset-of-compact, closed-interval-is-compact, lebesgue-number-lemma, diameter, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, cantor-set-is-null, hausdorff-measure, hausdorff-measure-of-compact-sets, hausdorff-dimension, hausdorff-measure-under-lipschitz-maps, hausdorff-measure-and-volume]
proof: full
sources:
  - ref: nechba-hausdorff-measure-introduction
    loc: "Theorem 4 과 그 증명 (p.26–27)"
    checked: original
    note: "출처는 측도가 1/2 이상 1 이하이고 차원이 ln 2/ln 3 임을 증명한다. 위쪽 부등식은 출처와 같이 m단계 구간으로 덮는다. 아래쪽을 1 로 올리는 (1)의 부등식과 그 증명은 이 사이트에서 썼다."
  - ref: michelucci-hausdorff-examples
    loc: "3.3절의 Step 1, Step 2 (p.10–11), 3.6절 (p.13)"
    checked: original
    note: "출처는 m단계 구간마다 질량을 똑같이 나누어 놓고 질량 분포 원리로 차원의 하한을 구한다. 이 항목은 구간의 개수를 직접 세어 측도의 값까지 구한다. 출처의 3.6절은 닮음 차원으로 같은 차원 ln 2/ln 3 을 다시 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
칸토어의 삼분 집합 $C$와 $m$단계의 $j$번째 구간 $J_{m,j}$는 [[cantor-set-is-null|칸토어의 삼분 집합]]의 것이고, 닫힌구간은 [[interval]]의 것이다. $\mathbb{R}$에는 보통 거리를 준다. $\mathscr{H}^s_\delta$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]]이고 실수 거듭제곱은 [[real-power]]의 것이다. 이 항목에서
$$
s = \frac{\ln 2}{\ln 3}
$$
로 둔다. $0 < s < 1$이고 $3^s = 2$이다.

**단계의 구간.** $m$이 자연수이면 $\mathcal{J}_m$은 $m$단계의 구간 $J_{m,1}, \dots, J_{m,2^m}$ 전체의 집합이고, $\mathcal{J}_0$은 $[0, 1]$ 하나만을 원소로 갖는 집합이다. $\alpha < \beta$인 실수 $\alpha$, $\beta$에 대하여 $J \subseteq [\alpha, \beta]$인 $J \in \mathcal{J}_m$의 개수를 $N_m(\alpha, \beta)$로 쓴다.

다음이 성립한다. $m$은 $0$ 이상인 정수이다.

1. (구간 하나에 드는 비율) $\mathcal{J}_m$의 원소는 길이가 $3^{-m}$인 닫힌구간 $2^m$개이고, 서로 다른 두 원소는 서로소이다. $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에서
   $$
   N_m(\alpha, \beta) \le 2^m (\beta - \alpha)^s
   $$
   이다.
2. (측도) 모든 양의 실수 $\delta$에서 $\mathscr{H}^s_\delta(C) = 1$이다. 따라서 $\mathscr{H}^s(C) = 1$이다.
3. (차원) $\dim_{\mathrm H} C = \dfrac{\ln 2}{\ln 3}$이다.
:::

:::english
Let $C$ be the Cantor ternary set, let $J_{m,j}$ ($1 \le j \le 2^m$) be its intervals of stage $m$, and put $s = \ln 2 / \ln 3$, so that $0 < s < 1$ and $3^s = 2$. For $m \ge 1$ let $\mathcal{J}_m$ be the set of the intervals of stage $m$, and let $\mathcal{J}_0$ have the single element $[0, 1]$. For real numbers $\alpha < \beta$ let $N_m(\alpha, \beta)$ be the number of $J \in \mathcal{J}_m$ with $J \subseteq [\alpha, \beta]$. For every integer $m \ge 0$:

1. (The share of one interval) $\mathcal{J}_m$ consists of $2^m$ pairwise disjoint closed intervals of length $3^{-m}$, and $N_m(\alpha, \beta) \le 2^m (\beta - \alpha)^s$ for all real $\alpha < \beta$.
2. (Measure) $\mathscr{H}^s_\delta(C) = 1$ for every real $\delta > 0$. Hence $\mathscr{H}^s(C) = 1$.
3. (Dimension) $\dim_{\mathrm H} C = \ln 2 / \ln 3$.
:::

## 직관

$m$단계 구간 $2^m$개로 $C$를 덮으면 길이의 $s$제곱의 합은 $2^m \cdot 3^{-ms}$입니다. $3^s = 2$가 되도록 $s$를 골랐으므로 이 합은 단계와 상관없이 늘 $1$입니다. 그래서 $C$의 $s$차원 측도는 $1$ 이하입니다. 더 싼 덮개는 없을까요? (2)는 어떤 덮개도 $1$보다 싸지 않다고 말합니다.

덮개를 상대하는 방법은 세기입니다. 콤팩트성 덕분에 아무 덮개나 유한 개의 열린집합으로 바꿀 수 있고, 단계 $m$을 충분히 크게 잡으면 $m$단계 구간 하나하나가 덮개의 원소 하나에 통째로 들어갑니다. 그러면 물음은 하나로 줄어듭니다. 길이가 $\ell$인 구간 하나가 $m$단계 구간을 많아야 몇 개 품을 수 있을까요? (1)의 답은 전체 $2^m$개 가운데 $\ell^s$의 비율까지입니다. 덮개의 원소들이 품는 비율을 더하면 $1$ 이상이어야 하므로, $\ell^s$의 합도 $1$ 이상입니다.

(1)이 왜 참일까요? 구간이 왼쪽 삼분의 일에만 걸치면 세 배로 늘려서 한 단계 앞의 문제로 돌아갑니다. 양쪽에 걸치는 구간은 가운데의 빈 틈을 건너느라 길이 $\frac13$을 써 버립니다. 양쪽에 실제로 들어간 길이 $a$, $b$는 각각 $\frac13$ 이하이므로 건너느라 쓴 길이가 $a + b$의 절반 이상입니다. 이 손해가 오목한 함수 $x^s$에서 구간을 둘로 나누어 얻는 이득을 메우고도 남거나 꼭 맞습니다.

## 증명

:::idea
$C$는 자신을 $\frac13$로 줄인 두 조각으로 되어 있고, 단계의 구간도 그렇다. 이것으로 (1)을 $m$에 대한 귀납법으로 보인다. (2)의 아래쪽은 임의의 덮개를 열린 유한 덮개로 바꾸고 르베그 수를 써서 (1)의 개수 세기로 옮긴다.
:::

:::hint
$[\alpha, \beta]$가 왼쪽 구간과 오른쪽 구간을 모두 품으면 $a = \frac13 - \max\{\alpha, 0\}$, $b = \min\{\beta, 1\} - \frac23$으로 둔다. $\beta - \alpha \ge a + \frac13 + b \ge \frac32(a + b)$이다.
:::

:::hint
$x^s$이 오목하므로 $a^s + b^s \le 2\bigl(\frac{a+b}{2}\bigr)^s$이다.
:::

:::proof
"칸토어 (n)"은 [[cantor-set-is-null|칸토어의 삼분 집합]]의 번호이고, "거듭제곱 (n)"은 [[real-power]]의 번호이다. $1 < 2 < 3$이고 $\ln$은 순증가이며 $\ln 1 = 0$이므로 $0 < \ln 2 < \ln 3$이고 $0 < s < 1$이다. $3^s = \exp(s \ln 3) = \exp(\ln 2) = 2$이다.

**(1).** 자연수 $m$에 대하여 $m$단계 구간의 왼쪽 끝점 전체의 집합을 $L_m = \{u_m(j) : 1 \le j \le 2^m\}$이라 하고 $L_0 = \{0\}$으로 둔다. $\mathcal{J}_m$은 $a \in L_m$에 대한 $[a, a + 3^{-m}]$ 전체의 집합이다. 실수 $x$에 대하여
$$
g_1(x) = \tfrac13 x, \qquad g_2(x) = \tfrac13 x + \tfrac23
$$
로 둔다. $0$ 이상인 모든 정수 $m$에서
$$
L_{m+1} = g_1(L_m) \cup g_2(L_m)
$$
임을 귀납법으로 보이자. 집합 $L$과 실수 $c$에 대하여 $L + c = \{x + c : x \in L\}$로 쓴다. $L_1 = \{0, \frac23\}$이므로 $m = 0$일 때 성립하고, $L_1 = L_0 \cup (L_0 + 2 \cdot 3^{-1})$이기도 하다. 이것과 칸토어 (1)의 (ii)에 의해 $0$ 이상인 모든 정수 $m$에서 $L_{m+1} = L_m \cup (L_m + 2 \cdot 3^{-(m+1)})$이다. $m$에서 성립한다고 하면
$$
\begin{aligned}
L_{m+2} &= L_{m+1} \cup (L_{m+1} + 2 \cdot 3^{-(m+2)}) \\
&= \bigcup_{i=1}^{2} \bigl( g_i(L_m) \\
&\qquad\ \cup (g_i(L_m) + 2 \cdot 3^{-(m+2)}) \bigr) \\
&= \bigcup_{i=1}^{2} g_i\bigl( L_m \\
&\qquad\ \cup (L_m + 2 \cdot 3^{-(m+1)}) \bigr) \\
&= g_1(L_{m+1}) \cup g_2(L_{m+1})
\end{aligned}
$$
이다. 셋째 등호는 $g_i(x + 3c) = g_i(x) + c$에서 나온다.

구간 $J = [a, a + 3^{-m}]$에 대하여 $g_i(J) = [g_i(a), g_i(a) + 3^{-(m+1)}]$이다. 따라서 $\mathcal{J}_{m+1}$은 $J \in \mathcal{J}_m$에 대한 $g_1(J)$와 $g_2(J)$ 전체의 집합이다. $J \subseteq [0, 1]$이므로 $g_1(J) \subseteq [0, \frac13]$이고 $g_2(J) \subseteq [\frac23, 1]$이다. $\mathcal{J}_0$의 원소는 하나이다. $\mathcal{J}_m$이 서로소인 구간 $2^m$개로 되어 있으면, $g_1$과 $g_2$가 단사이고 $[0, \frac13]$과 $[\frac23, 1]$이 서로소이므로 $\mathcal{J}_{m+1}$은 서로소인 구간 $2^m + 2^m = 2^{m+1}$개로 되어 있다. 귀납법에 의해 첫 문장이 성립한다.

이제 부등식을 $m$에 대한 귀납법으로 보인다. $N_m(\alpha, \beta) = 0$이면 분명하므로 $N_m(\alpha, \beta) \ge 1$이라 한다. $m = 0$이면 $[0, 1] \subseteq [\alpha, \beta]$이므로 $\beta - \alpha \ge 1$이고 거듭제곱 (6)의 (ii)에 의해 $N_0(\alpha, \beta) = 1 \le (\beta - \alpha)^s$이다.

$m$에서 모든 $\alpha < \beta$에 대해 성립한다고 하고 $N_{m+1}(\alpha, \beta) \ge 1$이라 하자. $i = 1, 2$에 대하여 $g_i(J) \subseteq [\alpha, \beta]$인 $J \in \mathcal{J}_m$의 개수를 $N^{(i)}$라 하면 $N_{m+1}(\alpha, \beta) = N^{(1)} + N^{(2)}$이다. $g_i(J) \subseteq [\alpha, \beta]$인 것은 정확히 $J$가 두 끝점이 $g_i^{-1}(\alpha)$, $g_i^{-1}(\beta)$인 닫힌구간에 포함될 때이고, 그 구간의 길이는 $3(\beta - \alpha)$이다.

*한쪽이 $0$인 경우.* $N^{(1)} = 0$이거나 $N^{(2)} = 0$이면, 남은 하나에 귀납 가정을 써서
$$
\begin{aligned}
N_{m+1}(\alpha, \beta) &\le 2^m \bigl(3(\beta - \alpha)\bigr)^s \\
&= 2^m \cdot 2 \cdot (\beta - \alpha)^s
\end{aligned}
$$
이다.

*둘 다 $1$ 이상인 경우.* $[\alpha, \beta]$는 $[0, \frac13]$에 든 구간 하나와 $[\frac23, 1]$에 든 구간 하나를 포함한다. 두 구간의 길이가 양수이므로 $\alpha < \frac13$이고 $\frac23 < \beta$이다. $a = \frac13 - \max\{\alpha, 0\}$, $b = \min\{\beta, 1\} - \frac23$으로 두면 $0 < a \le \frac13$, $0 < b \le \frac13$이다. $g_1(J) \subseteq [\alpha, \beta]$이면 $g_1(J) \subseteq [0, \frac13]$이기도 하므로 $g_1(J) \subseteq [\frac13 - a, \frac13]$이고, 따라서 $J$는 길이가 $3a$인 구간 $[1 - 3a, 1]$에 포함된다. 귀납 가정에 의해 $N^{(1)} \le 2^m (3a)^s = 2^{m+1} a^s$이다. 마찬가지로 $g_2(J) \subseteq [\alpha, \beta]$이면 $J \subseteq [0, 3b]$이므로 $N^{(2)} \le 2^{m+1} b^s$이다.

한편 $\alpha \le \frac13 - a$이고 $\frac23 + b \le \beta$이며 $a + b \le \frac23$이므로
$$
\begin{aligned}
\beta - \alpha &\ge a + b + \tfrac13 \\
&\ge a + b + \tfrac12(a + b) \\
&= 3 \cdot \frac{a + b}{2}
\end{aligned}
$$
이다. $x$에서의 값이 $x^s$인 함수는 $0 < s < 1$이므로 [[convexity-by-derivatives|도함수로 볼록을 판정하기]]의 (5)의 (iii)에 의해 $\mathbb{R}_{>0}$에서 순오목이고, 따라서 [[convex-function|오목]]이다. 정의에 $t = \frac12$을 넣으면 $\frac12 a^s + \frac12 b^s \le \bigl(\frac{a+b}{2}\bigr)^s$이다. 그러므로
$$
\begin{aligned}
(\beta - \alpha)^s &\ge 3^s \Bigl( \frac{a + b}{2} \Bigr)^s \\
&= 2 \Bigl( \frac{a + b}{2} \Bigr)^s \\
&\ge a^s + b^s
\end{aligned}
$$
이고 $N_{m+1}(\alpha, \beta) \le 2^{m+1}(a^s + b^s) \le 2^{m+1}(\beta - \alpha)^s$이다.

**(2).** $\delta$를 양의 실수라 하자.

*위쪽.* [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 $3^{-m} \le \delta$인 자연수 $m$이 있다. 칸토어의 삼분 집합의 정의에 의해 $C$는 $J_{m,1}, \dots, J_{m,2^m}$의 합집합에 포함되고, 이 구간들의 지름은 $3^{-m}$이므로([[diameter]]의 (7)) 이것은 $C$의 $\delta$-덮개열이다. 따라서
$$
\begin{aligned}
\mathscr{H}^s_\delta(C) &\le 2^m (3^{-m})^s \\
&= 2^m (3^s)^{-m} = 1
\end{aligned}
$$
이다.

*$C$는 콤팩트이다.* 칸토어 (7)에 의해 $C$ 밖의 점마다 그 점을 중심으로 하고 $C$와 만나지 않는 열린 공이 있으므로 $C$는 $\mathbb{R}$의 닫힌집합이다. 칸토어 (1)의 (i)에 의해 $C \subseteq [0, 1]$이고 $[0, 1]$은 [[closed-interval-is-compact|콤팩트]]이므로, [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 2에 의해 $C$는 $\mathbb{R}$의 콤팩트 부분집합이다.

*아래쪽.* $(U_i)$를 $C$의 $\delta$-덮개열, $\varepsilon$을 양의 실수라 하자. [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 (2)의 (i)에 의해 $C \subseteq V_1 \cup \dots \cup V_N$이고
$$
\begin{aligned}
&\sum_{i=1}^{N} \operatorname{dm}_s(V_i) \\
&\quad \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon
\end{aligned}
$$
인 유계인 열린집합 $V_1, \dots, V_N$이 있다. [[lebesgue-number-lemma|르베그 수 보조정리]]의 1에 의해 $C$에 대한 $\{V_1, \dots, V_N\}$의 르베그 수 $\lambda$가 있다. $3^{-m} < \lambda$인 자연수 $m$을 잡자. $J \in \mathcal{J}_m$이면 $J$의 지름은 $\lambda$보다 작고, 칸토어 (3)에 의해 $J$의 두 끝점은 $C$의 원소이다. 따라서 같은 보조정리의 3에 의해 $J \subseteq V_i$인 $i$가 있다.

$1 \le i \le N$인 $i$마다 $J \subseteq V_i$인 $J \in \mathcal{J}_m$의 개수를 $n_i$라 하자. $n_i \le 2^m \operatorname{dm}_s(V_i)$이다. $n_i = 0$이면 분명하다. $n_i \ge 1$이면 그런 $J$들의 왼쪽 끝점 가운데 가장 작은 것을 $\alpha_i$, 오른쪽 끝점 가운데 가장 큰 것을 $\beta_i$라 하자. $\alpha_i, \beta_i \in V_i$이므로 $\beta_i - \alpha_i \le \operatorname{diam} V_i$이고, $n_i \le N_m(\alpha_i, \beta_i)$이다. (1)에 의해
$$
\begin{aligned}
n_i &\le 2^m (\beta_i - \alpha_i)^s \\
&\le 2^m (\operatorname{diam} V_i)^s \\
&= 2^m \operatorname{dm}_s(V_i)
\end{aligned}
$$
이다. $\mathcal{J}_m$의 원소 $2^m$개가 저마다 어떤 $V_i$에 포함되므로
$$
\begin{aligned}
2^m &\le \sum_{i=1}^{N} n_i \\
&\le 2^m \sum_{i=1}^{N} \operatorname{dm}_s(V_i) \\
&\le 2^m \Bigl( \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon \Bigr)
\end{aligned}
$$
이다. $\varepsilon$이 임의이므로 $1 \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i)$이고, 덮개열이 임의이므로 $1 \le \mathscr{H}^s_\delta(C)$이다.

$\mathscr{H}^s(C)$는 $\mathscr{H}^s_\delta(C)$들의 상한이므로 $1$이다.

**(3).** $0 < \mathscr{H}^s(C) = 1 < \infty$이므로 [[hausdorff-dimension]]의 (2)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[(1)의 등호]
$[\alpha, \beta]$가 $l$단계 구간 하나이고 $l \le m$이면 (1)은 등호입니다. 그 안에 $m$단계 구간이 $2^{m-l}$개 들어 있고 $2^m (3^{-l})^s = 2^m \cdot 2^{-l}$이기 때문입니다. $[0, 1]$도 그렇습니다. 그래서 (1)의 오른쪽에 $1$보다 작은 상수를 곱하면 거짓이 됩니다.
:::

:::example[구간 하나로 덮기와 잘게 덮기]
$C$를 $[0, 1]$ 하나로 덮어도 합은 $1$이고, $1$단계 구간 두 개로 덮어도 $2 \cdot 3^{-s} = 1$입니다. (2)에 의해 $\mathscr{H}^s_\delta(C)$는 $\delta$를 바꾸어도 값이 달라지지 않습니다. 구간의 $1$차원 측도([[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1))에서도 $\delta$에 상관없이 값이 길이와 같습니다.
:::

:::counterexample[지수를 조금만 바꾸면]
$t > s$이면 $\mathscr{H}^t(C) = 0$이고, $0 \le t < s$이면 $\mathscr{H}^t(C) = \infty$입니다. $t = 1$이면 [[cantor-set-is-null|칸토어의 삼분 집합이 영집합]]이라는 것과 맞고, $t = 0$이면 $C$가 무한집합이라는 것과 맞습니다. $C$의 크기를 $0$도 $\infty$도 아닌 수로 재는 지수는 $\frac{\ln 2}{\ln 3}$ 하나뿐입니다.
:::

:::counterexample[$1$보다 작은 $s$를 아무것이나 쓰면]
(1)의 부등식은 $3^s = 2$라는 관계를 씁니다. $s$를 더 큰 $t$로 바꾸면 거짓입니다. $[\alpha, \beta] = [0, \frac13]$, $m = 1$이면 왼쪽은 $1$이고 오른쪽은 $2 \cdot 3^{-t} < 1$입니다.
:::

## 확인 질문

:::check[$C$를 지름이 모두 $\frac{1}{10}$인 집합으로 덮으려면 적어도 몇 개가 있어야 하는가?]
$k$개로 덮었다면 (2)에 의해 $k \cdot 10^{-s} \ge \mathscr{H}^s_{1/10}(C) = 1$이므로 $k \ge 10^s$입니다. $s = 0.6309\cdots$이므로 $10^s = 4.27\cdots$이고, 적어도 다섯 개가 있어야 합니다.
:::

:::check[증명에서 덮개를 열린 유한 덮개로 바꾼 까닭은?]
르베그 수를 쓰기 위해서입니다. 덮개가 무한 개이거나 열린집합이 아니면, 어떤 단계의 구간이 모두 덮개의 원소 하나에 통째로 들어간다는 보장이 없습니다. 예컨대 $C$를 $C \cap J_{1,1}$과 $C \cap J_{1,2}$ 둘로 덮으면, $C$는 구간을 포함하지 않으므로([[cantor-set-is-null|칸토어의 삼분 집합]]의 (6)) 단계의 구간을 통째로 품는 원소가 없습니다.
:::

:::check[$\{\frac13 x : x \in C\}$의 $s$차원 측도는?]
$\frac12$입니다. [[hausdorff-measure-under-lipschitz-maps|립시츠·횔더 사상과 하우스도르프 측도]]의 (4)에 의해 $3^{-s} \cdot 1 = \frac12$입니다. $C$는 이런 조각 두 개의 합집합이고 두 조각의 측도를 더하면 $1$입니다.
:::
