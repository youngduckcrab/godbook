---
title: 보렐의 정규수 정리
title_en: Borel's Normal Number Theorem
aliases: [보렐의 정리 (정규수), 거의 모든 실수는 정규수, almost all real numbers are normal, Borel normal number theorem, absolutely normal numbers]
kind: theorem
field: number-theory
msc: ["11K16", "37A44", "28A05"]
level: undergrad
summary: "정규수가 아닌 실수 전체의 집합이 영집합임을 증명한다. b배 사상이 에르고딕이므로 낱말마다 거의 모든 수에서 비율이 맞고, 예외를 덮는 구간의 열이 밑과 낱말에서 식으로 정해지므로 가산 개의 예외를 한꺼번에 버릴 수 있다. 따라서 길이가 양수인 모든 구간에 정규수가 있다."
requires: [normal-number, multiplication-by-b-is-mixing, time-average-equals-space-average, measure-preserving-map, measure-preserving-map-examples, ergodic-map, null-sets-for-a-set-algebra, null-set-of-reals, algebra-of-intervals-in-unit-interval, simple-functions-on-a-set-algebra, pairing-of-natural-numbers, countably-infinite-set]
proof: full
sources:
  - ref: aistleitner-berkes-tichy-lacunary-sequences
    loc: "1절 (p.2), 6절 Normality and pseudorandomness (p.20, pp.22–23)"
    checked: original
    note: "20쪽은 밑 b 를 하나 정하면 르베그 측도로 거의 모든 실수가 b 에서 정규이고, 따라서 거의 모든 실수가 모든 밑에서 정규라는 것을 보렐의 결과로 적는다. 증명은 싣지 않는다. 22쪽에서 23쪽으로 이어지는 문단은 {bⁿx} 가 b 를 곱하는 변환의 궤도이고 이 변환이 측도를 보존하며 에르고딕이라는 데서 에르고딕 이론과 이어진다고 적는다. 이 항목의 증명은 이 연결을 쓴다. '역사와 맥락'은 2쪽과 20쪽을 따른다."
  - ref: jin-continued-fraction-of-almost-all-numbers
    loc: "1.1절 Decimal expansions and normal numbers (p.2)"
    checked: original
    note: "모든 밑에서 정규가 아닌 수의 집합의 르베그 측도가 0 이라는 것을 보렐의 고전적인 결과로 적고, 증명은 다른 책을 가리킨다. (2)에 해당한다."
  - ref: planetmath-dynamical-systems
    loc: "normal number, 11K16-NormalNumber.tex:103–104"
    checked: original
    note: "절대 정규가 아닌 수의 집합의 르베그 측도가 0 이라는 것을 보렐이 증명했다고 적는다. 출처의 절대 정규가 이 사이트의 정규수이다. 증명은 싣지 않는다. 104행은 어느 밑 b 에서도 b진 정규가 아닌 수를 비가산 개 쉽게 만들 수 있다고 적는다. 정규수가 아닌 수가 영집합을 이루면서도 많다는 점에서 반례 '영집합이지만 어디에나 있다'와 이어진다."
  - ref: kocsard-ergodic-theory
    loc: "1.2.4소절 Normal numbers (p.7)"
    checked: original
    note: "에르고딕 이론의 방법으로 [0, 1] 의 거의 모든 점이 normal 임을 보일 수 있다고 증명 없이 적는다. 출처의 normal 은 숫자 하나하나의 비율만 보는 뜻이고, 이 항목은 모든 낱말의 비율을 본다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "부록 D, Theorem D.6 (p.241), Proposition D.7 (p.242)"
    checked: original
    note: "거의 모든 이진열이 콜모고로프의 뜻으로 무작위라는 정리와 무작위인 열은 모든 밑에서 정규라는 명제를 증명 없이 적고, 이것이 보렐의 1909년 결과를 함의한다고 말한다. (2)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$b$진 숫자와 낱말, $b$진 정규, 정규수는 [[normal-number|정규수]]의 것이다. $([0, 1), \mathcal{I}, \lambda)$는 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 확률공간이고, $\lambda$-거의 모든과 $\lambda$-영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]], $\mathbb{R}$의 영집합은 [[null-set-of-reals|ℝ 의 영집합]]의 것이다. 비가산은 [[countably-infinite-set|가산 무한 집합]]의 것이다.

1. (밑 하나) $b$가 $2$ 이상인 정수이면, $\lambda$-거의 모든 $x \in [0, 1)$에서 $x$는 $b$진 정규이다.
2. (모든 밑) 정규수가 아닌 실수 전체의 집합은 $\mathbb{R}$의 영집합이다. 특히 $\lambda$-거의 모든 $x \in [0, 1)$은 정규수이다.
3. (구간마다 있다) $s < t$인 모든 실수 $s$, $t$에 대하여 $[s, t)$에는 정규수가 있고, $[s, t)$에 드는 정규수 전체의 집합은 비가산이다.
:::

:::english
Base-$b$ digits and words, normality in base $b$ and normal numbers are as defined earlier on this site. $([0, 1), \mathcal{I}, \lambda)$ is the probability space of the algebra of intervals in the unit interval; $\lambda$-almost every, $\lambda$-null sets, null sets of $\mathbb{R}$ and uncountable sets are as defined earlier.

1. (One base) If $b$ is an integer with $b \ge 2$, then $\lambda$-almost every $x \in [0, 1)$ is normal in base $b$.
2. (All bases) The set of all real numbers that are not **normal** is a null set of $\mathbb{R}$. In particular, $\lambda$-almost every $x \in [0, 1)$ is a normal number.
3. (In every interval) For all real numbers $s < t$ there is a normal number in $[s, t)$, and the set of all normal numbers in $[s, t)$ is uncountable.
:::

## 직관

십면체 주사위를 던져 숫자를 하나씩 적으면 $0$과 $1$ 사이의 수가 하나 정해집니다. 오래 던지면 $7$이 열 번에 한 번꼴로 나오리라고 기대합니다. 이 정리는 그 기대가 어긋나는 수를 모두 모아도 길이의 합이 얼마든지 작은 구간들로 덮을 수 있다고 말합니다. 비유에서 주사위를 한 번 더 던지는 일이 $10$배 사상으로 한 걸음 옮기는 일이고, "길게 보면 열 번에 한 번"이 시간 평균이 구간의 길이로 가는 것입니다.

증명은 앞에서 준비한 것을 잇는 일입니다. 낱말 하나의 비율은 $b$배 사상의 시간 평균이고, $b$배 사상은 에르고딕이므로 낱말마다 예외는 영집합입니다. 남는 일은 모든 밑과 모든 낱말의 예외를 합치는 것입니다. 낱말은 밑마다 끝없이 많습니다. 예외마다 "작은 구간들로 덮을 수 있다"는 것만 알아서는 덮개를 동시에 하나씩 골라 와야 합니다. 여기서는 밑과 낱말을 넣으면 덮개가 나오는 식이 있으므로 고를 것이 없습니다.

정리가 말하는 것은 정규수가 아닌 수가 드물다는 것입니다. 눈앞에 있는 수 하나가 정규수인지는 이 정리로 알 수 없습니다.

## 증명

:::idea
$x \in [0, 1)$이면 처음 $N$자리에서 시작하는 낱말 $u$의 비율은, $u$가 정하는 눈금 구간의 $b$배 사상에 대한 방문 비율과 정확히 같다. 에르고딕이면 가산 개의 단순함수의 예외를 하나의 덮개열로 덮을 수 있고, 그 덮개열은 식으로 정해진다.
:::

:::hint
$T_b^k(x) = b^k x - \lfloor b^k x \rfloor$이다. [[normal-number|정규수]]의 (1)의 (iii)에서 $k = n - 1$로 두어라.
:::

:::hint
밑 $b$마다 덮개열이 하나씩 식으로 정해졌으면, 밑에 대한 합집합도 덮을 수 있다. $[0, 1)$ 밖의 실수는 정수만큼 옮겨서 얻는다.
:::

:::proof
**(1)** $b \ge 2$를 고정하고 $T_b$를 [[measure-preserving-map-examples|보측변환의 예]]의 $b$배 사상이라 하자. [[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3)에 의해 $T_b$는 $([0, 1), \mathcal{I}, \lambda)$에서 [[ergodic-map|에르고딕]]이다.

*낱말의 비율은 방문 비율이다.* $x \in [0, 1)$이라 하자. 보측변환의 예의 (2)의 (iii)에 의해 $0$ 이상인 모든 정수 $k$에서 $T_b^k(x) = T_{b^k}(x) = b^k x - \lfloor b^k x \rfloor$이고, 이것은 [[normal-number|정규수]]의 $t_k$이다. $u$가 길이 $l$인 $b$진 낱말이고 $m(u)$가 정규수의 (1)의 (iii)의 수일 때
$$
J_u = \Bigl[\frac{m(u)}{b^l},\ \frac{m(u) + 1}{b^l}\Bigr)
$$
로 두자. $J_u \in \mathcal{I}$이고 $\lambda(J_u) = \tfrac{1}{b^l}$이다. 그 (iii)에 의해 자연수 $n$에 대하여, $1 \le j \le l$인 모든 $j$에서 $d_{n+j-1} = u_j$인 것은 정확히 $T_b^{n-1}(x) \in J_u$일 때이다. $n$이 $1$부터 $N$까지 움직이면 $n - 1$은 $0$부터 $N - 1$까지 움직이므로, [[measure-preserving-map|보측변환]]의 (6)의 (i)에 의해 모든 자연수 $N$에서
$$
\frac{\operatorname{occ}(N; u)}{N} = \operatorname{Av}_N \chi_{J_u}(x)
$$
이다.

*낱말을 한 줄로 세우기.* 자연수 $j$에 대하여 $l = \kappa_1(j)$라 하고, $\kappa_2(j) \le b^l$이면 $i = \kappa_2(j) - 1$, 그렇지 않으면 $i = 0$으로 두어
$$
f_j = \chi_{[i/b^l,\ (i + 1)/b^l)}
$$
로 정한다. $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 함수이다. $(f_j)$는 $b$에서 식으로 정해지는 [[simple-functions-on-a-set-algebra|단순함수]]열이다. 길이 $l$인 모든 낱말 $u$에서 $0 \le m(u) \le b^l - 1$이므로, $\kappa_1(j) = l$이고 $\kappa_2(j) = m(u) + 1$인 $j$에서 $f_j = \chi_{J_u}$이다.

$x \in [0, 1)$이 $b$진 정규가 아니면 $\tfrac{\operatorname{occ}(N; u)}{N}$이 $\tfrac{1}{b^l}$로 수렴하지 않는 낱말 $u$가 있고, $f_j = \chi_{J_u}$인 $j$에서 $\operatorname{Av}_N f_j(x)$는 $\int f_j\,d\lambda = \tfrac{1}{b^l}$로 수렴하지 않는다. 따라서 $[0, 1)$의 수 가운데 $b$진 정규가 아닌 것 전체의 집합 $E_b$는, 어떤 $j$에서 $\operatorname{Av}_N f_j(x)$가 $\int f_j\,d\lambda$로 수렴하지 않는 $x$ 전체의 집합에 포함된다. [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (3)에 의해 뒤의 집합에는 $(f_j)$, $T_b$, $\lambda$에서 식으로 정해지는 $\lambda$-영 덮개열이 있고, 그것은 $E_b$의 $\lambda$-영 덮개열이기도 하다. 이 덮개열은 $b$만으로 정해진다. 그 $n$번째 항을 $A_{b, n}$이라 하자.

**(2)** $b \ge 2$인 모든 정수 $b$에 $E_b$의 $\lambda$-영 덮개열 $(A_{b, n})_n$을 짝짓는 함수가 정해졌다. [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (3)을 $k$번째 집합이 $E_{k+1}$이고 그 덮개열이 $(A_{k+1, n})_n$인 경우에 쓰면, $E = \bigcup_{k=1}^{\infty} E_{k+1}$은 $\lambda$-영집합이다. $E$는 $[0, 1)$의 수 가운데 정규수가 아닌 것 전체의 집합이므로 둘째 문장이 나온다. 또 그 항목의 (5)에 의해 $E$는 $\mathbb{R}$의 영집합이다. $E$의 영 덮개열 $\bigl((c_m), (d_m)\bigr)$을 하나 잡자.

자연수 $i$에 대하여 $z_{2i} = i$, $z_{2i-1} = 1 - i$로 두면 모든 정수가 $(z_j)$의 항이다. $x$가 실수이면 $x - \lfloor x \rfloor \in [0, 1)$이고, 정규수의 (4)에 의해 $x$가 정규수인 것은 정확히 $x - \lfloor x \rfloor$가 정규수일 때이다. 그러므로 정규수가 아닌 실수 전체의 집합은 $j$번째 항이 $\{y + z_j : y \in E\}$인 집합열의 합집합이다. $m$번째 항이 $c_m + z_j$, $d_m + z_j$인 두 실수열의 쌍은 $\{y + z_j : y \in E\}$의 영 덮개열이고, 이것들은 덮개열 하나 $\bigl((c_m), (d_m)\bigr)$과 $j$에서 식으로 정해진다. [[null-set-of-reals|ℝ 의 영집합]]의 (4)에 의해 합집합은 영집합이다.

**(3)** $F$를 정규수가 아닌 실수 전체의 집합, $M$을 $[s, t)$에 드는 정규수 전체의 집합이라 하자. $[s, t) \subseteq M \cup F$이다. $M$이 영집합이면 ℝ 의 영집합의 (5)에 의해 $M \cup F$도 영집합인데, 이것은 그 (7)에 어긋난다. 따라서 $M$은 영집합이 아니다. $\mathbb{R}$의 가산 부분집합은 영집합이므로(그 (3)) $M$은 가산이 아니다. 특히 $M$은 공집합이 아니다.
:::

## 예시와 반례

:::example[숫자 7을 쓰지 않는 수]
$10$진 숫자에 $7$이 한 번도 나오지 않는 실수를 생각합시다. 모든 $N$에서 $\operatorname{occ}(N; 7) = 0$이므로 $7$의 비율은 $\tfrac{1}{10}$로 가지 않고, 이런 수는 정규수가 아닙니다. (2)에 의해 이런 수 전체의 집합은 영집합입니다. $7$을 백만 번만 쓰는 수까지 넣어도 마찬가지입니다. $7$이 유한 번만 나오면 비율은 $0$으로 가기 때문입니다.

같은 까닭으로, 생일 여덟 자리를 이어 쓴 낱말이 $10$진 숫자에 유한 번만 나오는 실수도 영집합을 이룹니다. 거의 모든 실수의 숫자에는 그 여덟 자리가 끝없이 나오고, 시작하는 자리의 비율은 $\tfrac{1}{10^8}$로 갑니다.
:::

:::counterexample[영집합이지만 어디에나 있다]
정규수가 아닌 수가 드물다고 해서 어떤 구간에 하나도 없는 것은 아닙니다. 유리수는 정규수가 아니고([[normal-number|정규수]]의 (3)) 길이가 양수인 모든 구간에 있습니다. (3)과 합치면 길이가 양수인 모든 구간에 정규수도 있고 정규수가 아닌 수도 있습니다. 그러므로 어떤 수를 소수점 아래 몇 자리까지 알아도, 그것만으로는 그 수가 정규수인지 알 수 없습니다. 같은 숫자로 시작하는 수의 집합은 길이가 양수인 구간이기 때문입니다.
:::

## 역사와 맥락

보렐은 1909년에 정규수를 정의하고 거의 모든 실수가 정규수임을 보였습니다. 이때 쓴 것은 양 끝이 $2$진 눈금에 있는 구간의 지시함수를 주기 $1$로 넓힌 $f$로 만든 합 $\sum_{k=1}^{n} f(2^k x)$였습니다. 이 항목의 말로는 점 $T_2(x - \lfloor x \rfloor)$에서 출발한 $2$배 사상의 $n$번째 시간 평균에 $n$을 곱한 것입니다.

## 확인 질문

:::check[밑과 낱말마다 예외가 영집합이라는 것만 알면 (2)가 바로 나오는가?]
이 사이트의 도구로는 그렇지 않습니다. 영집합이라는 것은 덮개열이 있다는 말이고, [[null-set-of-reals|ℝ 의 영집합]]의 (4)는 집합마다 덮개열이 하나씩 이미 주어져 있을 때 합집합의 덮개열을 만듭니다. 있다는 것만 알면 끝없이 많은 밑에서 덮개열을 동시에 하나씩 골라야 합니다. 증명에서는 덮개열이 $b$에서 식으로 정해지므로 고르는 일이 없습니다. 유한 개의 밑만 다룬다면 하나씩 차례로 잡으면 되므로 이런 걱정이 없습니다.
:::

:::check[모든 실수는 두 정규수의 합인가?]
그렇습니다. $z$가 실수이고 $F$가 정규수가 아닌 실수 전체의 집합이라 합시다. $F$의 영 덮개열이 $\bigl((c_n), (d_n)\bigr)$이면, $n$번째 항이 $z - d_n$과 $z - c_n + (\tfrac{1}{2})^n$인 쌍은 $\{z - y : y \in F\}$의 영 덮개열입니다. $c_n \le y < d_n$이면 $z - d_n < z - y \le z - c_n$이고, 총길이는 $1$만큼만 늘어나기 때문입니다. 두 영집합의 합집합은 영집합이고 $\mathbb{R}$은 영집합이 아니므로, $x \notin F$이고 $z - x \notin F$인 실수 $x$가 있습니다. 이때 $z = x + (z - x)$는 두 정규수의 합입니다. 예를 들어 $0$도 두 정규수의 합이므로, 정규수의 합이 늘 정규수인 것은 아닙니다.
:::
