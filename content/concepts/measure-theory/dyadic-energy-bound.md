---
title: 이진 에너지 합으로 얻는 하한
title_en: The Lower Bound from Dyadic Energy Sums
aliases: [이진 에너지 합, dyadic energy sum, energy method]
kind: theorem
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "이진 질량의 제곱을 수준마다 더하고 2의 kt제곱을 곱해 합한 이진 에너지 합이 유한하면 t차원 하우스도르프 측도가 무한대임을 코시–슈바르츠 부등식으로 증명한다. 콤팩트 집합의 하우스도르프 차원은 이진 에너지 합이 유한한 지수들의 상한이다."
requires: [set, subset, function, finite-set, sum-over-a-finite-set, well-ordering-principle, order-properties-of-reals, upper-bound-and-supremum, real-power, geometric-sequence-limit, geometric-series, cauchy-schwarz-inequality, compact-space, diameter, euclidean-metric-on-rn, extended-nonnegative-reals, series-in-extended-nonnegative-reals, covering-number-at-a-scale, hausdorff-measure, hausdorff-measure-of-compact-sets, hausdorff-dimension, hausdorff-measure-and-volume, mass-distribution-principle, frostman-lemma-for-compact-sets]
proof: full
sources:
  - ref: david-weierstrass-box-dimension
    loc: "Remark 2.1 (p.14)"
    checked: original
    note: "출처는 집합 위에 놓인 보렐 측도의 t-에너지를 이중적분으로 정하고, 하우스도르프 차원이 에너지가 유한한 측도가 있는 t 의 상한임을 다른 문헌의 결과로 적는다. 이 항목은 이중적분 대신 이진 정육면체의 질량의 제곱을 더한 합을 쓴다. 진술과 증명은 이 사이트에서 썼다."
  - ref: lima-moreira-marstrand
    loc: "2.2절의 성질 (4) (p.4), 3절 앞부분 (p.4–5)"
    checked: original
    note: "출처는 이진 정사각형으로 된 덮개와 코시–슈바르츠 부등식으로 사영의 길이를 아래에서 누른다. 이 항목은 같은 부등식을 덮개의 원소마다의 질량에 쓴다."
  - ref: shmerkin-projections-of-fractals
    loc: "3.1절의 식 (3.1)과 그 아래 (p.5)"
    checked: original
    note: "출처는 반지름 r 인 공의 측도의 (q − 1)제곱을 그 측도로 적분한 것으로 L^q 차원을 정하고, q > 1 이면 그것이 측도의 아래 차원 이하라고 적는다. 증명은 다른 문헌에 맡긴다. q = 2 인 적분에서 공을 이진 정육면체로 바꾼 것이 e_k(μ)이다. 출처는 q = 2 인 차원을 correlation dimension 이라 부른다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 수준 $k$의 이진 정육면체의 집합 $\mathcal{D}_k$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 것이고, 이진 질량과 이진 질량이 집합 위에 놓인다는 말은 [[mass-distribution-principle|질량 분포 원리]]의 것이다. 하우스도르프 측도 $\mathscr{H}^t$는 [[hausdorff-measure]]의 것이고, 하우스도르프 차원 $\dim_{\mathrm H}$는 [[hausdorff-dimension]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. $[0, \infty]$의 원소열의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. $t$는 $0$ 이상인 실수이다.

**이진 에너지 합.** $\mu$가 $\mathbb{R}^n$의 이진 질량이라 하자. $0$ 이상인 정수 $k$마다 $\mu(Q) > 0$인 $Q \in \mathcal{D}_k$는 유한 개이다([[mass-distribution-principle|질량 분포 원리]]의 (4)의 (ii)). 이 유한 개에 걸친 제곱의 합을
$$
e_k(\mu) = \sum_{\substack{Q \in \mathcal{D}_k \\ \mu(Q) > 0}} \mu(Q)^2
$$
으로 쓴다. $i$번째 항이 $2^{(i-1)t} e_{i-1}(\mu)$인 원소열의 합
$$
\begin{aligned}
\mathcal{E}_t(\mu) &= \sum_{i=1}^{\infty} 2^{(i-1)t} e_{i-1}(\mu) \\
&= e_0(\mu) + 2^t e_1(\mu) \\
&\qquad + 2^{2t} e_2(\mu) + \cdots
\end{aligned}
$$
을 $\mu$의 **$t$차 이진 에너지 합**(dyadic energy sum)이라 한다. 이것은 $[0, \infty]$의 원소이다. $0$ 이상인 정수 $k_0$에 대하여 수준 $k_0$부터 더한 합 $\sum_{i=k_0+1}^{\infty} 2^{(i-1)t} e_{i-1}(\mu)$를 $R_{t,k_0}(\mu)$로 쓴다. $R_{t,0}(\mu) = \mathcal{E}_t(\mu)$이다.

다음이 성립한다. $K$는 $\mathbb{R}^n$의 콤팩트 부분집합이다.

1. (에너지가 유한하면 측도는 무한대) $\mu$가 $K$ 위에 놓인 이진 질량이고 $\mathcal{E}_t(\mu) < \infty$라 하자.
   - (i) $\mathcal{Q}$가 $0$ 이상인 정수 $k_0$ 이상의 수준의 이진 정육면체로 된 유한집합이고 $K \subseteq \bigcup \mathcal{Q}$이면
     $$
     \sum_{Q \in \mathcal{Q}} 2^{-k(Q)t} \ge \frac{1}{R_{t,k_0}(\mu)}
     $$
     이다. $k(Q)$는 $Q$의 수준이고, $R_{t,k_0}(\mu)$는 양의 실수이다.
   - (ii) $\mathscr{H}^t(K) = \infty$이다. 따라서 $\dim_{\mathrm H} K \ge t$이다.
2. (고르게 놓인 질량의 에너지) $\mu$가 $\mathbb{R}^n$의 이진 질량이고 $s$와 $c$가 양의 실수이며, $0$ 이상인 모든 정수 $k$와 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$이라 하자. $0 \le t < s$이면
   $$
   \mathcal{E}_t(\mu) \le \frac{c}{1 - 2^{t-s}}
   $$
   이다.
3. (차원의 식) $K \ne \emptyset$이면
   $$
   \begin{aligned}
   &\dim_{\mathrm H} K = \sup\{t \in \mathbb{R} : 0 \le t, \\
   &\quad \mathcal{E}_t(\mu) < \infty\text{인, } K \text{ 위에 놓인} \\
   &\quad \text{이진 질량 } \mu\text{가 있다}\}
   \end{aligned}
   $$
   이다. 오른쪽은 $[0, \infty]$에서의 상한이고 $\sup \emptyset = 0$이다.
:::

:::english
Let $\mu$ be a dyadic mass on $\mathbb{R}^n$ and $t \ge 0$. For each integer $k \ge 0$ let $e_k(\mu)$ be the sum of $\mu(Q)^2$ over the finitely many $Q \in \mathcal{D}_k$ with $\mu(Q) > 0$. The **dyadic energy sum** of order $t$ is $\mathcal{E}_t(\mu) = \sum_{i=1}^{\infty} 2^{(i-1)t} e_{i-1}(\mu) \in [0, \infty]$, and $R_{t,k_0}(\mu) = \sum_{i=k_0+1}^{\infty} 2^{(i-1)t} e_{i-1}(\mu)$ is its part from level $k_0$ on. Let $K$ be a compact subset of $\mathbb{R}^n$.

1. (Finite energy forces infinite measure) Let $\mu$ be carried by $K$ with $\mathcal{E}_t(\mu) < \infty$.
   - (i) If $\mathcal{Q}$ is a finite set of dyadic cubes of levels at least $k_0$ and $K \subseteq \bigcup \mathcal{Q}$, then $\sum_{Q \in \mathcal{Q}} 2^{-k(Q)t} \ge 1/R_{t,k_0}(\mu)$, where $k(Q)$ is the level of $Q$ and $R_{t,k_0}(\mu)$ is a positive real number.
   - (ii) $\mathscr{H}^t(K) = \infty$; hence $\dim_{\mathrm H} K \ge t$.
2. (Energy of an evenly spread mass) Let $s, c > 0$ and $\mu(Q) \le c\,2^{-ks}$ for all $k \ge 0$ and $Q \in \mathcal{D}_k$. If $0 \le t < s$, then $\mathcal{E}_t(\mu) \le c/(1 - 2^{t-s})$.
3. (A formula for the dimension) If $K \ne \emptyset$, then $\dim_{\mathrm H} K$ is the supremum in $[0, \infty]$ of the set of real $t \ge 0$ for which some dyadic mass $\mu$ carried by $K$ has $\mathcal{E}_t(\mu) < \infty$, with $\sup \emptyset = 0$.
:::

## 직관

[[mass-distribution-principle|질량 분포 원리]]를 쓰려면 정육면체 하나하나의 질량이 모두 작아야 합니다. 수준마다 정육면체 하나에만 질량이 지나치게 몰려도, 나머지가 아무리 고르더라도 가정이 깨집니다. 실제로 질량을 만들어 보면 모든 정육면체를 한꺼번에 누르기는 어렵고, 평균을 셈하기는 쉬운 때가 많습니다.

이진 에너지 합은 평균으로 재는 방법입니다. $e_k(\mu)$는 질량의 제곱의 합입니다. 수준 $k$에서 질량이 고르게 퍼져 있으면 작고, 몇 군데에 몰려 있으면 큽니다. 한 정육면체에 다 몰려 있으면 $1$이고, $N$개에 똑같이 나뉘어 있으면 $\frac1N$입니다. 여기에 $2^{kt}$을 곱해 더한 것이 유한하다는 말은, 눈금이 작아질 때 질량이 충분히 빨리 퍼진다는 뜻입니다.

퍼져 있는 질량이 왜 덮개를 비싸게 만들까요? 코시–슈바르츠 부등식 때문입니다. 덮개의 원소들의 질량을 더하면 $1$ 이상입니다. 질량을 $2^{-kt/2}$과 $2^{kt/2}\mu(Q)$의 곱으로 보면, 한쪽의 제곱의 합은 덮개의 값이고 다른 쪽의 제곱의 합은 에너지의 일부입니다. 두 합의 곱이 $1$ 이상이므로 에너지가 작을수록 덮개는 비쌉니다. 덮개를 잘게 할수록 에너지의 꼬리만 쓰이고, 꼬리는 $0$으로 갑니다. 그래서 측도는 양수일 뿐 아니라 무한대입니다.

에너지는 흔히 두 점의 거리의 $-t$제곱을 두 번 적분한 값으로 정합니다. 여기서는 적분 대신 정육면체의 질량만 더하는 꼴을 씁니다.

## 증명

:::idea
덮개를 이루는 이진 정육면체들의 질량의 합이 $1$ 이상이라는 부등식에 코시–슈바르츠를 쓴다. 거꾸로 [[frostman-lemma-for-compact-sets|프로스트만 보조정리]]가 주는 질량은 에너지가 유한하다. 두 방향을 합치면 차원의 식이 된다.
:::

:::hint
$\mu(Q) = 2^{-k(Q)t/2} \cdot 2^{k(Q)t/2}\mu(Q)$로 나누어 쓴다.
:::

:::proof
"콤팩트 (n)"은 [[hausdorff-measure-of-compact-sets|콤팩트 집합의 하우스도르프 측도에 관한 정리]]의 번호, "차원 (n)"은 [[hausdorff-dimension]]의 번호, "합 (n)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호, "질량 (n)"은 [[mass-distribution-principle|질량 분포 원리]]의 번호이다.

**(1).** (i) $R = R_{t,k_0}(\mu)$로 쓴다. 합 (4)에 의해 $\mathcal{E}_t(\mu)$는 처음 $k_0$개 항의 합과 $R$의 합이므로 $R < \infty$이다. 질량 (4)의 (ii)에 의해 수준마다 $\mu$의 값이 양수인 정육면체가 있으므로 $e_k(\mu) > 0$이고, $R$은 양의 실수이다.

$\mu(Q) > 0$인 $Q \in \mathcal{Q}$ 전체의 집합을 $\mathcal{Q}^{+}$라 하자. 질량 (4)의 (iii)에 의해 $1 \le \sum_{Q \in \mathcal{Q}^{+}} \mu(Q)$이고, 특히 $\mathcal{Q}^{+}$는 공집합이 아니다. $\mathcal{Q}^{+}$의 원소를 늘어놓고 두 실수의 열 $2^{-k(Q)t/2}$과 $2^{k(Q)t/2}\mu(Q)$에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 4를 쓰면
$$
\begin{aligned}
1 &\le \Bigl( \sum_{Q \in \mathcal{Q}^{+}} \mu(Q) \Bigr)^2 \\
&\le \Bigl( \sum_{Q \in \mathcal{Q}^{+}} 2^{-k(Q)t} \Bigr) \\
&\qquad \cdot \Bigl( \sum_{Q \in \mathcal{Q}^{+}} 2^{k(Q)t} \mu(Q)^2 \Bigr)
\end{aligned}
$$
이다. 둘째 괄호를 수준마다 묶는다. $\mathcal{Q}^{+}$의 원소의 수준은 $k_0$ 이상이고, 그 가운데 가장 큰 것을 $l$이라 하자. 수준이 $k$인 것에 걸친 $\mu(Q)^2$의 합은 $e_k(\mu)$ 이하이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)), 둘째 괄호는 $k = k_0, \dots, l$에 걸친 $2^{kt} e_k(\mu)$의 합 이하이고, 합 (2)에 의해 $R$ 이하이다. 첫째 괄호는 $\sum_{Q \in \mathcal{Q}} 2^{-k(Q)t}$ 이하이다. 따라서 $1 \le R \sum_{Q \in \mathcal{Q}} 2^{-k(Q)t}$이다.

(ii) $k_0$을 $0$ 이상인 정수, $\delta = 2^{-k_0}$이라 하고 $V_1, \dots, V_N$을 $K$의 열린 유한 $\delta$-덮개라 하자. 공집합인 것을 뺀다. $\mathbb{R}^n$의 공집합이 아닌 유계인 열린집합의 지름은 양수이다(질량 (2)의 (ii)). $i$마다 $\operatorname{diam} V_i \le 2^{-k}$이고 $k \ge k_0$인 정수 $k$ 가운데 가장 큰 것을 $k_i$라 하자. $\operatorname{diam} V_i \le 2^{-k_0}$이고 $2^{-k}$은 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]의 1) [[well-ordering-principle|정렬 원리]]에 의해 $k_i$가 있다. $2^{-k_i} < 2\operatorname{diam} V_i$이므로 $2^{-k_i t} \le 2^t \operatorname{dm}_t(V_i)$이다($t = 0$이면 양쪽이 $1$이다). $V_i$는 [[covering-number-at-a-scale|눈금마다의 덮개 수]]의 (4)의 (iii)에 의해 $V_i$와 만나는 $\mathcal{D}_{k_i}$의 원소 $2^n$개 이하로 덮인다. 이 정육면체를 모두 모은 유한집합을 $\mathcal{Q}$라 하면 $K \subseteq \bigcup \mathcal{Q}$이고 (i)에 의해
$$
\begin{aligned}
\frac{1}{R_{t,k_0}(\mu)} &\le \sum_{Q \in \mathcal{Q}} 2^{-k(Q)t} \\
&\le 2^{n+t} \sum_{i=1}^{N} \operatorname{dm}_t(V_i)
\end{aligned}
$$
이다. 덮개가 임의이므로 콤팩트 (2)의 (ii)에 의해
$$
\begin{aligned}
\mathscr{H}^t(K) &\ge \mathscr{F}^t_\delta(K) \\
&\ge \frac{1}{2^{n+t} R_{t,k_0}(\mu)}
\end{aligned}
$$
이다. $k_0$은 $0$ 이상인 아무 정수이다. $R_{t,k_0}(\mu)$는 $\mathcal{E}_t(\mu)$에서 처음 $k_0$개 항의 합을 뺀 것이고 그 부분합은 $\mathcal{E}_t(\mu)$로 수렴하므로, $k_0$을 크게 하면 $R_{t,k_0}(\mu)$는 얼마든지 작은 양수가 된다. 따라서 $\mathscr{H}^t(K)$는 모든 실수 이상이고 $\mathscr{H}^t(K) = \infty$이다. 차원 (2)의 (iii)에 의해 $\dim_{\mathrm H} K \ge t$이다.

**(2).** $0$ 이상인 정수 $k$에서 질량 (4)의 (ii)에 의해
$$
\begin{aligned}
e_k(\mu) &\le c\,2^{-ks} \sum_{\substack{Q \in \mathcal{D}_k \\ \mu(Q) > 0}} \mu(Q) \\
&= c\,2^{-ks}
\end{aligned}
$$
이다. 따라서 $2^{kt} e_k(\mu) \le c\,(2^{t-s})^k$이다. $0 < 2^{t-s} < 1$이므로 합 (5)와 (3)의 (i), [[geometric-series|등비급수]]의 2에 의해 $\mathcal{E}_t(\mu) \le c/(1 - 2^{t-s})$이다.

**(3).** 오른쪽의 집합을 $Z$라 하자. $t \in Z$이면 (1)의 (ii)에 의해 $t \le \dim_{\mathrm H} K$이므로 $\sup Z \le \dim_{\mathrm H} K$이다. 거꾸로 $0 \le t < \dim_{\mathrm H} K$라 하고 $t < s < \dim_{\mathrm H} K$인 실수 $s$를 잡자. 차원 (1)에 의해 $\mathscr{H}^s(K) = \infty$이므로 [[frostman-lemma-for-compact-sets|프로스트만 보조정리]]의 (4)에 의해 $K$ 위에 놓인 이진 질량 $\mu$와 양의 실수 $c$가 있어 모든 $k$와 모든 $Q \in \mathcal{D}_k$에서 $\mu(Q) \le c\,2^{-ks}$이다. (2)에 의해 $\mathcal{E}_t(\mu) < \infty$이고 $t \in Z$이다. 따라서 $\dim_{\mathrm H} K > 0$이면 $\dim_{\mathrm H} K$보다 작은 $0$ 이상인 모든 실수가 $Z$에 들어 $\sup Z \ge \dim_{\mathrm H} K$이고, $\dim_{\mathrm H} K = 0$이면 $\sup Z \ge 0$이다.
:::

## 예시와 반례

:::example[$[0, 1]$의 길이]
$\mathbb{R}^1$에서 $K = \{te_1 : 0 \le t \le 1\}$이고, $\mu$는 $\{te_1 : 0 \le t < 1\}$에 포함되는 $Q$에서 변의 길이, 다른 $Q$에서 $0$인 이진 질량이라 합시다. 수준 $k$에서 질량이 양수인 정육면체는 $2^k$개이고 질량은 $2^{-k}$씩이므로 $e_k(\mu) = 2^{-k}$입니다. $0 \le t < 1$이면
$$
\begin{aligned}
\mathcal{E}_t(\mu) &= \sum_{i=1}^{\infty} (2^{t-1})^{i-1} \\
&= \frac{1}{1 - 2^{t-1}}
\end{aligned}
$$
입니다. (2)에서 $s = 1$, $c = 1$로 둔 값과 꼭 같습니다.
:::

:::counterexample[문턱에서는 거꾸로 가지 않는다]
위의 예에서 $t = 1$이면 모든 항이 $1$이어서 $\mathcal{E}_1(\mu) = \infty$입니다. 이것은 $\mu$를 잘못 골라서가 아닙니다. $\mathscr{H}^1([0, 1]) = 1$이므로([[hausdorff-measure-and-volume|길이·부피와의 비교]]의 (1)) (1)의 (ii)에 의해 $K$ 위에 놓인 어떤 이진 질량도 $\mathcal{E}_1$이 유한할 수 없습니다. 이렇게 $\mathscr{H}^t(K)$가 양수이면서 유한할 때는 (3)의 집합에 $t = \dim_{\mathrm H} K$가 들지 않습니다.
:::

:::counterexample[한 점에 모인 질량]
$K$가 한 점 집합이면 $K$ 위에 놓인 이진 질량은 수준마다 정육면체 하나에 질량 $1$을 줍니다. 모든 $e_k$가 $1$이므로 $\mathcal{E}_0(\mu) = \infty$입니다. (3)의 집합은 공집합이고, 상한을 $0$으로 읽어 $\dim_{\mathrm H} K = 0$이 됩니다. $K$가 공집합이 아닌 유한집합일 때도 (1)의 (ii)에 의해 집합은 공집합입니다. $\mathscr{H}^0(K)$가 원소의 개수여서 $\infty$가 아니기 때문입니다.
:::

:::example[한 점 둘레에 질량이 몰려도]
$\mathbb{R}^1$에서 원점을 품은 수준 $k$의 정육면체를 $Q_k$라 하고, 이진 질량 $\nu$를 다음과 같이 정합시다. $\nu(Q_k) = 2^{-k/2}$이고, $Q_{k-1}$의 자식 가운데 $Q_k$가 아닌 것의 질량 $2^{-(k-1)/2} - 2^{-k/2}$은 그 안에서 길이에 비례하여 나눕니다. $\nu(Q_0) = 1$입니다. $s > \frac12$이면 $2^{-k/2} \le c\,2^{-ks}$이 모든 $k$에서 성립하는 $c$가 없으므로 (2)의 가정이 깨집니다.

에너지는 다릅니다. $\nu(Q_k)^2 = 2^{-k}$이고, $1 \le i \le k$인 $i$마다 $Q_{i-1}$에서 $Q_i$를 뺀 쪽에 든 수준 $k$의 정육면체 $2^{k-i}$개의 질량의 제곱의 합은 $(2^{-(i-1)/2} - 2^{-i/2})^2\, 2^{-(k-i)}$으로 $2^{-k}$보다 작습니다. 그래서 $e_k(\nu) \le (k + 1)2^{-k}$이고, $0 \le t < 1$이면 $(k + 1)2^{-k(1-t)}$의 급수가 수렴하므로 $\mathcal{E}_t(\nu) < \infty$입니다. (1)은 $\nu$로도 $[0, 1]$의 차원의 하한 $1$을 줍니다. 정육면체마다 누르는 [[mass-distribution-principle|질량 분포 원리]]의 (3)을 $\nu$에 쓰면 $\frac12$까지만 얻습니다.
:::

## 확인 질문

:::check[$K$ 위에 놓인 이진 질량 $\mu$가 $\mathcal{E}_0(\mu) < \infty$를 만족하면 $K$에 대해 무엇을 알 수 있는가?]
$K$가 무한집합입니다. (1)의 (ii)에 의해 $\mathscr{H}^0(K) = \infty$이고, 이것은 $K$가 무한집합이라는 말과 같습니다.
:::

:::check[$\mathcal{E}_t(\mu) < \infty$이고 $0 \le t' < t$이면 $\mathcal{E}_{t'}(\mu)$도 유한한가?]
그렇습니다. $k \ge 0$에서 $2^{kt'} \le 2^{kt}$이므로 항마다 비교하면 됩니다.
:::

:::check[(1)의 (i)에서 $\mathcal{Q}$에 겹치는 정육면체가 있어도 되는가?]
됩니다. 질량의 합이 $1$ 이상이라는 것은 겹침이 있어도 성립하고, 수준마다 묶을 때 같은 정육면체는 $\mathcal{Q}$에 한 번만 들어 있습니다.
:::
