---
title: 해리스–케스텐 정리
title_en: The Harris–Kesten Theorem
aliases: [해리스-케스텐 정리, 평면 격자의 임계 확률, 케스텐 정리, 임계 확률은 1/2, Harris-Kesten theorem, Kesten's theorem, critical probability one half]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "82B43"]
level: undergrad
summary: 평면 정사각 격자에서 변을 독립으로 열 때 임계 확률은 정확히 1/2 이고, 바로 그 값에서는 무한 덩어리가 없다. 크기가 네 배씩 커지는 고리마다 길이 막힐 확률이 일정한 양수 이상이라는 것과 임계점 아래의 지수 감소를 합쳐 증명한다.
requires: [crossing-long-rectangles, self-dual-crossing-probability, rectangle-crossing-duality, harris-inequality, percolation-mean-field-lower-bound, percolation-probability-and-critical-point, zero-one-law-for-infinite-cluster, bernoulli-percolation, bounds-for-critical-probability, percolation-on-trees, geometric-sequence-limit, power-of-a-real-number]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "4절, Theorem 8, p.9, 그리고 1절의 역사, p.2"
    checked: original
    note: "(1)의 둘째 문장이 Theorem 8 이다. 출처는 고리마다 네 직사각형을 긴 쪽으로 건너는 열린 경로로 둘러싸는 사이클을 만들고 쌍대 격자로 옮긴다. 고리의 안쪽과 바깥쪽 크기 4^k 과 3·4^k 은 출처와 같다. 여기서는 사이클을 만들지 않고, 네 직사각형을 짧은 쪽으로 건너는 열린 경로가 없다는 것으로 바꾸어 센다. 출처는 해리스가 1960년에 임계 확률이 1/2 이상임을, 케스텐이 1980년에 1/2 임을 증명했다고 적는다."
  - ref: duminil-copin-tassion-percolation-zd
    loc: "Theorem 1.1, p.2, Remark 6, p.3"
    checked: original
    note: "임계 확률의 상한과 (3)의 두 부등식은 이 정리에서 p_c = 1/2 을 넣은 것이다. 출처는 상한에 장의 논증을 합치면 p_c = 1/2 이 된다고 적는다. 여기서는 장의 논증을 쓰지 않는다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.1절, Proposition 2.1, p.21, Corollary 2.2, Theorem 2.3, p.22, Theorem 2.4, p.23"
    checked: original
    note: "같은 정리를 증명한다. 1/2 에서 스며들지 않는다는 것은 무한한 덩어리가 하나뿐이라는 것과 제곱근 요령에서 얻고, 상한은 지수 감소에서 얻는다. 여기서는 앞의 것에 무한한 덩어리가 하나뿐이라는 것을 쓰지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$P_p$, $S_n$, 덩어리는 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, $\theta_{2,n}$, $\theta_2$, 임계 확률 $p_c(2)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. 무한 덩어리가 있다는 것은 [[zero-one-law-for-infinite-cluster|무한 덩어리의 0–1 법칙]]의 것이다. $0 \le p \le 1$이고 평면 격자 $\mathbb{Z}^2$만 생각한다.

1. ($\frac{1}{2}$에서) 모든 자연수 $K$에서
   $$
   \theta_{2,\,3 \cdot 4^K}\bigl(\tfrac{1}{2}\bigr) \le \bigl(1 - 2^{-172}\bigr)^K
   $$
   이다. 따라서 $\theta_2\bigl(\frac{1}{2}\bigr) = 0$이다.
2. (해리스–케스텐 정리) $p_c(2) = \frac{1}{2}$이다.
3. (양쪽) $p < \frac{1}{2}$이면 모든 자연수 $n$에서 $\theta_{2,n}(p) \le \exp(-cn)$인 양수 $c$가 있다. $p > \frac{1}{2}$이면 $\theta_2(p) \ge 2 - \dfrac{1}{p} > 0$이다. 무한 덩어리가 있을 확률은 $p \le \frac{1}{2}$이면 $0$이고 $p > \frac{1}{2}$이면 $1$이다.
:::

:::english
The probability $P_p$, the sets $S_n$ and clusters are those of the entry on Bernoulli percolation; $\theta_{2,n}$, $\theta_2$ and the critical probability $p_c(2)$ are those of the entry on the percolation probability and the critical point. That there is an infinite cluster is meant as in the entry on the zero–one law for the infinite cluster. Here $0 \le p \le 1$, and only the square lattice $\mathbb{Z}^2$ is considered.

1. (At $\frac{1}{2}$) For every natural number $K$,
   $$
   \theta_{2,\,3 \cdot 4^K}\bigl(\tfrac{1}{2}\bigr) \le \bigl(1 - 2^{-172}\bigr)^K.
   $$
   Hence $\theta_2\bigl(\frac{1}{2}\bigr) = 0$.
2. (The Harris–Kesten theorem) $p_c(2) = \frac{1}{2}$.
3. (Both sides) If $p < \frac{1}{2}$, there is a positive number $c$ with $\theta_{2,n}(p) \le \exp(-cn)$ for every natural number $n$. If $p > \frac{1}{2}$, then $\theta_2(p) \ge 2 - \dfrac{1}{p} > 0$. The probability that there is an infinite cluster is $0$ if $p \le \frac{1}{2}$ and $1$ if $p > \frac{1}{2}$.
:::

## 직관

동전이 공정한 평면 격자에서 원점을 떠나 멀리 가 봅시다. 거리 $4$에서 $12$ 사이, $16$에서 $48$ 사이, $64$에서 $192$ 사이처럼 크기만 다른 고리를 차례로 지나야 합니다. 고리마다 길이 완전히 막혀 있을 확률은 아주 작더라도 크기와 관계없는 양수 이상입니다. 고리끼리는 변을 함께 쓰지 않으므로 독립입니다. 막힐 기회가 끝없이 오면 언젠가는 막힙니다. 그래서 $\frac{1}{2}$에서는 스며들지 않습니다.

반대로 $\frac{1}{2}$보다 조금만 크면 스며듭니다. $\frac{1}{2}$이 임계 확률보다 작다면 건널 확률이 지수의 빠르기로 줄어야 하는데, 가로가 한 칸 긴 직사각형을 건널 확률은 늘 $\frac{1}{2}$이기 때문입니다.

두 쪽의 증명은 성격이 다릅니다. 앞의 것은 평면이라는 것과 쌍대성을 끝까지 쓰고, 뒤의 것은 모든 차원에서 성립하는 전이의 급격함에 쌍대성을 한 번만 더합니다.

## 증명

:::idea
원점에서 $S_{3m}$까지 가는 길은 $\Lambda_m$을 둘러싼 네 직사각형 가운데 하나를 짧은 쪽으로 건넌다. 네 직사각형이 모두 막힐 확률을 쌍대성으로 긴 직사각형을 건널 확률로 바꾼다.
:::

:::hint
$S_{3m}$에 처음 닿은 점의 첫째 좌표가 $3m$이라면, 그 앞에서 첫째 좌표가 마지막으로 $m$이었던 점부터 봅니다.
:::

:::hint
짧은 쪽으로 건너지 못할 확률은 $1 - h(2m, 6m) = h(6m + 1, 2m - 1)$입니다. $m \ge 4$이면 $6m + 1 \le 9(m - 1)$입니다.
:::

:::proof
$h(a, b) = P_{1/2}(\mathrm{LR}(a, b))$로 쓴다. $\mathrm{LR}$는 [[rectangle-crossing-duality|직사각형 건너기의 쌍대성]]의 것이다.

**(1) 네 직사각형.** $m$을 자연수라 하고 $T_1 = \{m, \dots, 3m\} \times \{-3m, \dots, 3m\}$이라 하자. $T_1$은 $R(2m, 6m)$을 옮긴 것이다. $T_1$을 $(i, j)$를 $(-i, j)$로, $(i, j)$를 $(j, i)$로, $(i, j)$를 $(j, -i)$로 보낸 것을 차례로 $T_2$, $T_3$, $T_4$라 하자. $T_1$을 첫째 좌표가 $m$인 점에서 $3m$인 점까지 건너는 열린 경로와, 그것을 같은 함수로 옮긴 $T_2$, $T_3$, $T_4$의 열린 경로를 *짧은 건너기*라 하자.

$0 \leftrightarrow S_{3m}$이면 $T_1, \dots, T_4$ 가운데 하나에 짧은 건너기가 있다. $w$를 $0$에서 $S_{3m}$의 점으로 가는 열린 경로로서 끝점에서 처음으로 $S_{3m}$에 닿는 것이라 하자. $w$의 끝점을 $w(k)$라 하면 그 좌표 가운데 하나의 절댓값이 $3m$이다. 네 경우는 위의 함수들로 서로 옮겨지므로 $w(k)$의 첫째 좌표가 $3m$이라 하자. $w(0)$의 첫째 좌표는 $0$이고 한 걸음에 첫째 좌표는 많아야 $1$ 변하므로, 첫째 좌표가 $m$인 $w(i)$ 가운데 $i$가 가장 큰 것이 있다. 그 뒤로 첫째 좌표는 $m$보다 크고, $w$의 모든 점은 $\Lambda_{3m}$에 든다. 따라서 $i$부터 $k$까지의 $w$는 $T_1$의 짧은 건너기이다.

**(1) 막힐 확률.** $m \ge 4$라 하자. $T_1$에 짧은 건너기가 없을 확률은 $1 - h(2m, 6m)$이다. 쌍대성의 (2)에 $a = 2m$, $b = 6m$, $p = \frac{1}{2}$을 넣으면 이것은 $h(6m + 1, 2m - 1)$과 같다. $m \ge 4$이면 $6m + 1 \le 9(m - 1)$이고 $2m - 1 \ge 2(m - 1)$이므로, [[self-dual-crossing-probability|자기쌍대인 직사각형과 임계 확률의 상한]]의 (1)과 [[crossing-long-rectangles|긴 직사각형을 건너는 확률]]의 (3)에 의해
$$
\begin{aligned}
&h(6m + 1, 2m - 1) \\
&\quad \ge h\bigl(9(m - 1), 2(m - 1)\bigr) \\
&\quad \ge 2^{-43}
\end{aligned}
$$
이다. $T_i$에 짧은 건너기가 없다는 네 사건은 확률이 같은 감소사건이므로, [[harris-inequality|해리스 부등식]]의 (2)에 의해 네 사건이 모두 일어날 확률은 $2^{-172}$ 이상이다. 그러므로 $T_1, \dots, T_4$ 가운데 하나에 짧은 건너기가 있다는 사건 $\mathcal{Y}_m$의 확률은 $1 - 2^{-172}$ 이하이다.

**(1) 고리마다 되풀이.** $1 \le k \le K$인 $k$마다 $m = 4^k$으로 둔다. $\mathcal{Y}_{4^k}$은 두 끝이 모두 $4^k \le \|x\|_\infty \le 3 \cdot 4^k$인 변으로 정해진다. $3 \cdot 4^k < 4^{k+1}$이므로 $k$가 다르면 이런 변의 집합은 서로소이고, $\mathcal{Y}_4, \dots, \mathcal{Y}_{4^K}$은 독립이다. $0 \leftrightarrow S_{3 \cdot 4^K}$이면 베르누이 스며들기의 (5)의 (ii)에 의해 모든 $k \le K$에서 $0 \leftrightarrow S_{3 \cdot 4^k}$이므로 $\mathcal{Y}_{4^k}$이 모두 일어난다. 따라서 확률은 $(1 - 2^{-172})^K$ 이하이다. $K$를 키우면 오른쪽은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]) $\theta_2\bigl(\frac{1}{2}\bigr) = \inf_n \theta_{2,n}\bigl(\frac{1}{2}\bigr) = 0$이다.

**(2)** (1)에 의해 $\frac{1}{2}$은 $\theta_2(p) = 0$인 $p$이므로 $p_c(2) \ge \frac{1}{2}$이다. $p_c(2) \le \frac{1}{2}$은 자기쌍대인 직사각형과 임계 확률의 상한의 (3)이다.

**(3)** 첫 문장은 [[percolation-mean-field-lower-bound|임계점 위의 하한과 두 임계점의 일치]]의 (3)이다. 같은 (3)에 $p_c(2) = \frac{1}{2}$을 넣으면 $p > \frac{1}{2}$일 때
$$
\begin{aligned}
\theta_2(p) &\ge \frac{p - \frac{1}{2}}{p \cdot \frac{1}{2}} \\
&= 2 - \frac{1}{p} > 0
\end{aligned}
$$
이다. $p \le \frac{1}{2}$이면 $\theta_2$가 단조증가하므로 $0 \le \theta_2(p) \le \theta_2\bigl(\frac{1}{2}\bigr) = 0$이다. 마지막 문장은 무한 덩어리의 0–1 법칙의 (3)이다.
:::

## 예시와 반례

:::example[하한의 값]
$p = \frac{3}{4}$이면 (3)의 하한은 $2 - \frac{4}{3} = \frac{2}{3}$입니다. [[bounds-for-critical-probability|임계 확률의 범위]]에서 둘레를 세어 얻은 $\frac{40}{49}$이 이 $p$에서는 더 큽니다. $p = 0.6$이면 하한은 $\frac{1}{3}$이고, 둘레를 세는 방법은 $9(1 - p)^2 = 1.44 > 1$이라 아무것도 주지 않습니다.
:::

:::example[아주 느린 감소]
(1)에서 $\theta_{2,n}\bigl(\frac{1}{2}\bigr)$의 상계가 $\frac{1}{2}$ 아래로 내려가려면 $K$가 $2^{171}$쯤은 되어야 합니다. 한편 자기쌍대인 직사각형과 임계 확률의 상한의 (3)에 의해 $\theta_{2,n}\bigl(\frac{1}{2}\bigr) \ge \frac{1}{2n}$이므로, 임계 확률에서 멀리 갈 확률은 $0$으로 가지만 지수의 빠르기로 가지는 않습니다.
:::

:::counterexample[다른 그래프의 임계 확률]
$\frac{1}{2}$은 평면 정사각 격자의 변을 여는 모형의 값입니다. $\mathbb{Z}^1$에서는 $1$이고, 점마다 $b$개로 갈라지는 나무에서는 $\frac{1}{b}$입니다([[percolation-on-trees|나무 위의 스며들기]]). 이 정리의 증명은 격자의 쌍대가 다시 같은 격자라는 데 기대고 있어 다른 그래프에 그대로 옮길 수 없습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 m = 3 을 쓰면 어디가 막히나요?]
$6m + 1 = 19$이고 $9(m - 1) = 18$이라 가로의 비교가 되지 않습니다. $m = 4$이면 $25 \le 27$로 됩니다. 그래서 고리의 크기를 $4^1$부터 시작합니다.
:::

:::check[p = 1/2 에서 원점의 덩어리는 확률 1 로 유한합니다. 그 평균 크기도 유한할까요?]
아닙니다. $\frac{1}{2} = p_c(2)$이므로 임계점 위의 하한과 두 임계점의 일치의 (4)에 의해 $\sum_{x \in \Lambda_n} P_{1/2}(0 \leftrightarrow x) \ge \frac{n + 1}{4}$입니다. 덩어리는 늘 유한하지만 평균 크기는 무한합니다.
:::
