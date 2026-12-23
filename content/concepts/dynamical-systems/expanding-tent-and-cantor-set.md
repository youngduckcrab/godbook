---
title: 텐트 사상과 칸토어의 삼분 집합
title_en: The Tent Map of Slope Three and the Cantor Ternary Set
aliases: [기울기 3인 텐트 사상, 칸토어의 삼분 집합과 이동 사상, 칸토어의 삼분 집합의 비가산성, Cantor ternary set and the tent map, Cantor set is uncountable, Cantor set as a repeller]
kind: theorem
field: dynamical-systems
msc: ["37E05", "37B10", "26A03"]
level: undergrad
summary: 기울기가 3 인 텐트 사상을 끝없이 되풀이해도 [0, 1] 을 벗어나지 않는 점의 집합이, 구간의 가운데 3분의 1 을 거듭 빼서 만든 칸토어의 삼분 집합과 같다는 것을 증명한다. 그래서 칸토어의 삼분 집합은 두 글자의 무한 열의 공간과 위상동형이고, 고립점이 없으며 비가산이다. 3진 전개는 쓰지 않는다.
requires: [set, set-operations, image-and-preimage, injective-surjective-bijective, mathematical-induction, interval, power-of-a-real-number, sequence-of-sets, countably-infinite-set, cluster-point-in-a-space, compact-space, metric-subspace-topology, homeomorphism, iterates-of-a-map, periodic-point-of-a-map, truncated-tent-maps, space-of-infinite-sequences-of-letters, shift-map, topological-conjugacy, devaney-chaos, itinerary-conjugacy, cantor-set-is-null]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.4절 Cantor sets and the tent map, (11.16)–(11.18), Lemma 11.4 다음 문단 (pp.298–299), (11.20)–(11.22) (pp.299–300), Theorem 11.5 (p.301), Problem 11.7 (p.301)"
    checked: original
    note: "출처는 μ = 3 이면 얻는 집합이 'precisely the Cantor middle-thirds set' 이라고 증명 없이 적고, 이어서 3진 전개로 Λ_n = {x : 처음 n 자리에 1 이 없다}를 연습(Problem 11.7)으로 남긴다. 이 항목은 3진 전개를 쓰지 않고, 칸토어의 삼분 집합의 정의(왼쪽 끝점의 재귀)에서 (1)의 두 식을 증명해 (2)를 얻는다. 출처의 Λ_n 은 이 항목의 K_n 이다. (3)은 출처의 Theorem 11.5 를 μ = 3 에 쓴 것이고, 출처는 두 점 이상의 구간을 포함하지 않고 고립점이 없는 콤팩트 집합을 모두 Cantor set 이라 부른다."
  - ref: ruette-chaos-on-the-interval
    loc: "8.6절 Cantor set, Proposition 8.57 (p.197), Example 8.59 와 그림 (p.198), Example 8.60 (pp.198–199), Theorem 8.62 (p.199)"
    checked: original
    note: "출처는 구간을 삼등분해 가운데 열린구간을 빼는 일을 되풀이해 K_n 과 그 교집합 K 를 만들고 triadic Cantor set 이라 부른다. 이 항목의 C_n 과 같은 방법이다. K 가 Cantor set 이라는 것은 보일 수 있다고만 적는다. 비가산이라는 것은 Proposition 8.57 에서, 두 글자의 무한 열의 공간과 위상동형이라는 것은 Theorem 8.62 에서 모든 Cantor set 에 대해 진술한다. 예시 '다른 기울기에서 얻는 집합'처럼 남기는 길이의 비를 1/2 보다 작은 다른 수로 바꾼 집합들을 Example 8.60 끝에서 말한다."
  - ref: lebl-basic-analysis-2
    loc: "10.3.2 소절, Example 10.3.8 (p.113), 10.3.4 소절, Exercise 10.3.10 (p.115), Exercise 10.3.11 (p.116)"
    checked: original
    note: "출처는 칸토어 집합이 [0, 1] 과 일대일 대응하고 가산이 아니라는 것을 연습문제로 남긴다. (3)의 비가산은 이 가운데 뒤의 것이다. 외측도가 0 이라는 것은 Exercise 10.3.10 의 c), 구간을 포함하지 않는다는 것은 Exercise 10.3.11 이 묻는다. 참고 '영집합이면서 비가산인 집합'이 모은 세 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$C_n$과 $C$는 [[cantor-set-is-null|칸토어의 삼분 집합]] 항목의 것이다. 곧 $C_1 = \left[0, \frac13\right] \cup \left[\frac23, 1\right]$이고, $C_n$은 길이가 $\left(\frac13\right)^n$인 $n$단계의 닫힌구간 $2^n$개의 합집합이며, $n + 1$단계의 구간들은 $n$단계의 구간을 하나하나 삼등분해 가운데 것을 뺀 것이고, $C$는 $C_n$ 전체의 교집합이다. $\operatorname{tent}_3 : \mathbb{R} \to \mathbb{R}$는 [[truncated-tent-maps|텐트 사상]]이다. 곧 $x \le \frac12$이면 $\operatorname{tent}_3(x) = 3x$, $x \ge \frac12$이면 $\operatorname{tent}_3(x) = 3 - 3x$이다. $K_n$, $K_\infty$, $F$와 여정 $h$는 [[itinerary-conjugacy|여정과 이동 사상]]의 (4)를 $\mu = 3$에 쓴 것이다. 아래에서 $n$은 자연수이다.

1. ($C_n$의 두 식) 실수 $x$에 대하여 $x \in C_n$인 것은 정확히 $1 - x \in C_n$일 때이다. 또
   $$
   \begin{aligned}
   C_{n+1} ={}& \{x : 0 \le x \le \tfrac13, \\
   &\quad\ 3x \in C_n\} \\
   &\cup \{x : \tfrac23 \le x \le 1, \\
   &\quad\ 3x - 2 \in C_n\}
   \end{aligned}
   $$
   이다.
2. (같은 집합) 모든 자연수 $n$에서 $K_n = C_n$이고, 따라서 $K_\infty = C$이다. 곧 $C$는 $0$ 이상인 모든 정수 $m$에서 $\operatorname{tent}_3^m(x) \in [0, 1]$인 실수 $x$ 전체의 집합이다.
3. (칸토어의 삼분 집합의 모양) $\operatorname{tent}_3(C) = C$이고, 여정 $h : C \to \{1, 2\}^{\mathbb{N}}$은 $\operatorname{tent}_3$을 $C$로 제한한 함수 $C \to C$를 이동 사상으로 옮기는 위상 켤레이다. 특히 $C$는 [[space-of-infinite-sequences-of-letters|두 글자의 무한 열의 공간]] $\{1, 2\}^{\mathbb{N}}$과 위상동형이다. $C$는 콤팩트이고, 고립점이 없으며, 비가산이다. $C \to C$로 본 $\operatorname{tent}_3$은 데바니의 뜻으로 혼돈이다.
:::

:::english
The sets $C_n$ and $C$ are those of the entry on the Cantor ternary set. That is, $C_1 = \left[0, \frac13\right] \cup \left[\frac23, 1\right]$; $C_n$ is the union of the $2^n$ closed intervals of stage $n$, each of length $\left(\frac13\right)^n$; the intervals of stage $n + 1$ are obtained by dividing each interval of stage $n$ into three equal parts and removing the middle one; and $C$ is the intersection of all the $C_n$. The map $\operatorname{tent}_3 : \mathbb{R} \to \mathbb{R}$ is the tent map: $\operatorname{tent}_3(x) = 3x$ if $x \le \frac12$ and $\operatorname{tent}_3(x) = 3 - 3x$ if $x \ge \frac12$. The sets $K_n$, $K_\infty$, the map $F$ and the itinerary $h$ are those of part (4) of the entry on itineraries, with $\mu = 3$. Below, $n$ is a natural number.

1. (Two formulas for $C_n$) For real $x$ we have $x \in C_n$ exactly when $1 - x \in C_n$. Moreover,
   $$
   \begin{aligned}
   C_{n+1} ={}& \{x : 0 \le x \le \tfrac13, \\
   &\quad\ 3x \in C_n\} \\
   &\cup \{x : \tfrac23 \le x \le 1, \\
   &\quad\ 3x - 2 \in C_n\}.
   \end{aligned}
   $$
2. (The same set) We have $K_n = C_n$ for every natural number $n$, hence $K_\infty = C$. That is, $C$ is the set of all real $x$ with $\operatorname{tent}_3^m(x) \in [0, 1]$ for every integer $m \ge 0$.
3. (The shape of the Cantor ternary set) We have $\operatorname{tent}_3(C) = C$, and the itinerary $h : C \to \{1, 2\}^{\mathbb{N}}$ is a topological conjugacy carrying the restriction $C \to C$ of $\operatorname{tent}_3$ to the shift map. In particular $C$ is homeomorphic to the space $\{1, 2\}^{\mathbb{N}}$ of infinite sequences of two letters. The set $C$ is compact, has no isolated points and is uncountable. The map $\operatorname{tent}_3$, regarded as a map $C \to C$, is chaotic in the sense of Devaney.
:::

## 직관

칸토어의 삼분 집합은 가위로 만듭니다. 구간을 셋으로 나눠 가운데를 잘라 내고, 남은 두 토막에서 또 가운데를 잘라 내는 일을 끝없이 되풀이합니다. 이 정리는 같은 집합을 가위 없이 만듭니다. 점마다 기울기가 $3$인 텐트 사상을 거듭 적용해 보고, 한 번이라도 $[0, 1]$ 밖으로 나가는 점을 버립니다. 남는 점이 바로 $C$입니다.

왜 같은지는 한 걸음을 보면 알 수 있습니다. 첫 걸음에 밖으로 나가는 점은 가운데 토막 $\left(\frac13, \frac23\right)$의 점입니다. 첫 가위질로 잘려 나가는 점과 같습니다. 왼쪽 토막은 세 배로 늘어나 $[0, 1]$ 전체가 되므로, 둘째 걸음에 나가는 점은 늘어난 그림의 가운데 토막, 곧 왼쪽 토막의 가운데 3분의 1에 있던 점입니다. 둘째 가위질이 잘라 내는 곳입니다. 큰 그림에서 가운데를 자르는 일과 작은 토막에서 가운데를 자르는 일이 세 배 확대로 겹쳐집니다.

오른쪽 토막에서는 텐트 사상이 그림을 세 배로 늘이면서 좌우를 뒤집습니다. 그래도 괜찮은 것은 $C_n$이 좌우 대칭이기 때문입니다. (1)의 첫 식이 이 대칭이고, 둘째 식이 "전체를 3분의 1로 줄인 것 두 벌을 양 끝에 놓으면 다음 단계가 된다"는 닮음입니다.

이렇게 보면 $C$의 점은 여정, 곧 왼쪽이면 $1$, 오른쪽이면 $2$로 적은 끝없는 글자의 열과 하나씩 짝이 맞습니다. 글자의 열은 셀 수 없이 많으므로 $C$의 점도 셀 수 없이 많습니다. 토막의 끝점들만 남을 것 같다는 느낌은 틀렸습니다. 끝점은 셀 수 있을 만큼밖에 없고, $C$에는 끝점이 아닌 점이 그보다 훨씬 많이 있습니다.

## 증명

:::idea
칸토어의 삼분 집합의 정의는 $n$단계의 구간을 삼등분해 $n + 1$단계를 만든다. 먼저 "$n + 1$단계의 구간은 $n$단계의 구간을 3분의 1로 줄여 양 끝에 놓은 것"임을 귀납법으로 보인다. 이 식은 텐트 사상으로 정한 $K_{n+1}$의 정의와 좌우 대칭만큼만 다르다.
:::

:::hint
닫힌구간 $I$에서 왼쪽 3분의 1을 남기는 일과, $I$ 전체를 3분의 1로 줄이는 일은 어느 것을 먼저 해도 결과가 같다.
:::

:::hint
$x \in \left[\frac23, 1\right]$이면 $3 - 3x = 1 - (3x - 2)$이다.
:::

:::proof
**1의 증명.** 닫힌구간 $I = [a, a + \ell]$에 대하여 $I$를 삼등분한 것 가운데 왼쪽 것과 오른쪽 것을
$$
\begin{aligned}
P(I) &= \left[a,\ a + \tfrac{\ell}{3}\right], \\
Q(I) &= \left[a + \tfrac{2\ell}{3},\ a + \ell\right]
\end{aligned}
$$
로 쓰자. $n$단계의 구간 전체의 집합을 $\mathcal{J}_n$이라 하면, $\mathcal{J}_1 = \left\{\left[0, \frac13\right], \left[\frac23, 1\right]\right\}$이고, [[cantor-set-is-null|칸토어의 삼분 집합]] 항목의 (1)의 (ii)에 의해 $\mathcal{J}_{n+1}$은 $I \in \mathcal{J}_n$의 $P(I)$와 $Q(I)$ 전체의 집합이다.

실수 $x$에 대하여 $\alpha(x) = \frac x3$, $\beta(x) = \frac{x + 2}{3}$, $\rho(x) = 1 - x$로 둔다. $\alpha$와 $\beta$는 닫힌구간을 길이가 3분의 1인 닫힌구간으로 보내고 왼쪽과 오른쪽을 바꾸지 않으며, $\rho$는 길이를 그대로 두고 왼쪽과 오른쪽을 바꾼다. 따라서 모든 닫힌구간 $I$에서
$$
\begin{gathered}
P(\alpha(I)) = \alpha(P(I)), \\
Q(\alpha(I)) = \alpha(Q(I)), \\
P(\beta(I)) = \beta(P(I)), \\
Q(\beta(I)) = \beta(Q(I)), \\
\rho(P(I)) = Q(\rho(I)), \\
\rho(Q(I)) = P(\rho(I))
\end{gathered}
$$
이다.

*대칭.* 모든 $n$에서 $I \in \mathcal{J}_n$이면 $\rho(I) \in \mathcal{J}_n$임을 [[mathematical-induction|귀납법]]으로 보인다. $\rho$는 $\mathcal{J}_1$의 두 구간을 맞바꾼다. $n$에서 성립하고 $I \in \mathcal{J}_n$이면 $\rho(I) \in \mathcal{J}_n$이므로 $\rho(P(I)) = Q(\rho(I))$와 $\rho(Q(I)) = P(\rho(I))$는 $\mathcal{J}_{n+1}$의 원소이다. $x \in C_n$이면 $x \in I$인 $I \in \mathcal{J}_n$이 있고 $1 - x \in \rho(I) \subseteq C_n$이다. $1 - (1 - x) = x$이므로 거꾸로도 성립한다.

*닮음.* 모든 $n$에서 $\mathcal{J}_{n+1}$이 $I \in \mathcal{J}_n$의 $\alpha(I)$와 $\beta(I)$ 전체의 집합임을 귀납법으로 보인다. $n = 1$이면
$$
\begin{gathered}
\alpha\left(\left[0, \tfrac13\right]\right) = \left[0, \tfrac19\right], \\
\alpha\left(\left[\tfrac23, 1\right]\right) = \left[\tfrac29, \tfrac13\right], \\
\beta\left(\left[0, \tfrac13\right]\right) = \left[\tfrac23, \tfrac79\right], \\
\beta\left(\left[\tfrac23, 1\right]\right) = \left[\tfrac89, 1\right]
\end{gathered}
$$
이고, 이것은 $\mathcal{J}_1$의 두 구간의 $P$와 $Q$ 넷과 같다. $n$에서 성립한다고 하자. $\mathcal{J}_{n+2}$는 $I' \in \mathcal{J}_{n+1}$의 $P(I')$, $Q(I')$ 전체이고 $I'$은 $I \in \mathcal{J}_n$의 $\alpha(I)$나 $\beta(I)$이므로, $\mathcal{J}_{n+2}$는 $I \in \mathcal{J}_n$의 $\alpha(P(I))$, $\alpha(Q(I))$, $\beta(P(I))$, $\beta(Q(I))$ 전체이다. $P(I)$와 $Q(I)$ 전체가 $\mathcal{J}_{n+1}$이므로 $n + 1$에서도 성립한다.

따라서 $C_{n+1} = \alpha(C_n) \cup \beta(C_n)$이다. $C_n \subseteq [0, 1]$이므로 $x \in \alpha(C_n)$인 것은 정확히 $x \in \left[0, \frac13\right]$이고 $3x \in C_n$일 때이고, $x \in \beta(C_n)$인 것은 정확히 $x \in \left[\frac23, 1\right]$이고 $3x - 2 \in C_n$일 때이다.

**2의 증명.** $\mu = 3$이면 [[itinerary-conjugacy|여정과 이동 사상]]의 (4)의 두 구간은 $J_1 = \left[0, \frac13\right]$, $J_2 = \left[\frac23, 1\right]$이므로 $K_1 = C_1$이다. $K_n = C_n$이라 하자. $K_{n+1}$의 정의에 의해 $x \in K_{n+1}$인 것은 정확히 $x \in \left[0, \frac13\right]$이고 $3x \in C_n$이거나, $x \in \left[\frac23, 1\right]$이고 $3 - 3x \in C_n$일 때이다. $3 - 3x = 1 - (3x - 2)$이므로 (1)의 첫 식에 의해 $3 - 3x \in C_n$은 $3x - 2 \in C_n$과 같고, (1)의 둘째 식에 의해 $K_{n+1} = C_{n+1}$이다. 모든 $n$에서 같으므로 $K_\infty = C$이고, 마지막 문장은 여정과 이동 사상의 (6)이다.

**3의 증명.** $K_\infty = C$이고 $F$는 $\operatorname{tent}_3$을 $C$로 제한한 것이므로, 여정과 이동 사상의 (2)와 (3)의 (i), (iii)이 그대로 진술이다.
:::

## 예시와 반례

:::example[끝점이 아닌 점 $\tfrac14$]
$\operatorname{tent}_3\left(\frac14\right) = \frac34$이고 $\operatorname{tent}_3\left(\frac34\right) = 3 - \frac94 = \frac34$입니다. $\frac14$의 궤도는 $\left\{\frac14, \frac34\right\}$로 $[0, 1]$을 벗어나지 않으므로, (2)에 의해 $\frac14 \in C$이고 $\frac34 \in C$입니다. 여정은 차례로 $1, 2, 2, 2, \dots$와 $2, 2, 2, \dots$입니다. 그런데 $n$단계의 구간의 끝점은 모두 정수를 $3^n$으로 나눈 꼴입니다. $\frac14 = \frac{k}{3^n}$이면 $3^n = 4k$가 되어 홀수가 짝수와 같아지므로, $\frac14$은 어느 단계의 구간의 끝점도 아닙니다.
:::

:::example[다른 기울기에서 얻는 집합]
$\operatorname{tent}_4$로 같은 일을 하면 첫 단계에서 길이 $\frac12$인 가운데 토막이 빠지고 $\left[0, \frac14\right]$과 $\left[\frac34, 1\right]$이 남습니다. 끝까지 머무는 점의 집합 $K_\infty$는 $C$와 다른 집합입니다. 예컨대 $\frac13$은 $C$의 원소이지만 $\operatorname{tent}_4\left(\frac13\right) = \frac43$이므로 이 집합의 원소가 아닙니다. 그래도 두 집합은 저마다 $\{1, 2\}^{\mathbb{N}}$과 위상동형이므로 서로 위상동형이고, 그 위의 두 텐트 사상은 [[topological-conjugacy|위상 켤레]]의 (2)에 의해 위상 켤레입니다.
:::

:::counterexample[구간을 포함하지 않지만 고립점이 있는 집합]
$A = \{0\} \cup \left\{\frac1i : i \in \mathbb{N}\right\}$은 콤팩트이고 어떤 구간도 포함하지 않지만, $1$은 $\frac12$보다 큰 점이 $A$에 $1$뿐이므로 $A$의 고립점입니다. $A$는 가산이기도 합니다. 콤팩트이고 구간을 포함하지 않는다는 것만으로는 $C$와 위상동형이라고 할 수 없습니다.
:::

:::remark[영집합이면서 비가산인 집합]
칸토어의 삼분 집합 항목의 (5)에 의해 $C$는 영집합이고, (3)에 의해 비가산입니다. 길이로 재면 없는 것이나 다름없는 집합이 점의 개수로는 가산집합보다 큽니다. $C$가 구간을 포함하지 않는다는 것은 그 항목의 (6)이기도 하고, 여정과 이동 사상의 (3)의 (ii)이기도 합니다. 앞의 것은 길이로, 뒤의 것은 두 점의 거리가 끝없이 벌어질 수 없다는 것으로 증명합니다.
:::

## 확인 질문

:::check[분모가 13인 점]
$\frac{3}{13}$은 $C$의 원소일까요? 그 여정은 무엇일까요?

---

$\frac{3}{13} \le \frac13$이므로 $\operatorname{tent}_3\left(\frac{3}{13}\right) = \frac{9}{13}$이고, $\frac{9}{13} \ge \frac23$이므로 다음 값은 $3 \cdot \frac{4}{13} = \frac{12}{13}$, 그다음 값은 $3 \cdot \frac{1}{13} = \frac{3}{13}$입니다. 세 걸음마다 되풀이되어 $[0, 1]$을 벗어나지 않으므로 $C$의 원소입니다. 여정은 $1, 2, 2, 1, 2, 2, \dots$이고, $\frac{3}{13}$은 $\operatorname{tent}_3$의 주기 $3$인 점입니다.
:::

:::check[대칭이 쓰이는 곳]
$3x$를 $\left[0, \frac13\right]$에서, $3x - 2$를 $\left[\frac23, 1\right]$에서 쓰는 함수로 같은 일을 하면 $K_n$은 무엇이 될까요?

---

이번에도 $C_n$입니다. 오른쪽 토막에서도 그림을 뒤집지 않으므로 (1)의 둘째 식이 그대로 $K_{n+1}$의 정의가 되고, 대칭은 쓸 필요가 없습니다. 이 함수도 두 구간에서 순증가하고 거리를 세 배로 늘이므로 여정과 이동 사상의 가정을 만족합니다. 다만 여정은 달라집니다. 이 함수에서 $1$은 고정점이라 여정이 $2, 2, 2, \dots$이지만, 텐트 사상에서 $1$의 여정은 $2, 1, 1, 1, \dots$입니다.
:::
