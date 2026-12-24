---
title: 유한집합에서 함수를 되풀이한 수열
title_en: Iterating a Function on a Finite Set
aliases: [반복 수열의 꼬리와 주기, 플로이드의 순환 찾기, 토끼와 거북이, rho 모양, Floyd's cycle-finding, tortoise and hare, eventually periodic sequence]
kind: theorem
field: number-theory
msc: ["11Y05", "05A05"]
level: undergrad
summary: 원소가 N 개인 집합 S 위의 함수 f 를 x_0 에서 되풀이하면 수열은 처음 μ 개의 항을 지난 뒤 주기 λ 로 되풀이되고 μ + λ ≤ N 이다. x_i = x_{2i} 인 i ≥ 1 은 정확히 μ 이상인 λ 의 배수이므로, x_i 와 x_{2i} 를 함께 구해 견주면 많아야 N 번의 비교와 3N 번의 함수 계산으로 되풀이를 알아챈다.
proof: full
requires: [set, function, finite-set, number-of-elements-is-unique, pigeonhole-principle, recursion-theorem, well-ordering-principle, prime-number, divisibility, division-theorem, mathematical-induction]
sources:
  - ref: oi-wiki-primality-and-factoring
    loc: "Pollard Rho 算法, 利用最大公约数求出一个约数, pollard-rho.md:92–100; 实现, Floyd 判环, pollard-rho.md:119–125"
    checked: original
    note: "출처는 f(x) = (x^2 + c) mod N 을 x_1 에서 되풀이한 수열이 'ρ' 모양이 된다는 것을 N = 50, c = 6, x_1 = 1 의 수열 1, 7, 5, 31, 17, 45, 31, … 로 보인다. Floyd 판정은 빠른 쪽이 b = f(f(b)), 느린 쪽이 a = f(a) 로 움직여 만날 때 '相遇时 A 跑过的总距离减去 B 跑过的总距离一定是圈长的倍数' 라는 경주의 비유로 설명한다. 출처는 x_1 부터 번호를 매기고, 이 항목은 x_0 부터 매긴다. 이 항목의 (1)–(3)은 만나는 번호를 꼬리의 길이와 주기로 진술한다."
  - ref: ruette-chaos-on-the-interval
    loc: "1.2.2소절 Trajectory, orbit, periodic point, p.3"
    checked: original
    note: "출처는 f 를 n 번 되풀이한 점이 주기점인 0 이상의 정수 n 이 있을 때 x 를 'eventually periodic' 이라 한다. 출처의 f 는 위상 동역학계의 사상이다. 유한집합에서는 모든 점이 이 뜻으로 eventually periodic 이고, (1)의 μ 가 그런 n 가운데 가장 작은 것, λ 가 그 주기점의 주기이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합과 함수는 [[set|집합]]과 [[function|함수]]의 것이고, 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 정수 $a$, $b$에 대하여 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이다.

**설정.** $S$가 원소를 $N$개 갖는 유한집합($N \ge 1$)이고 $f : S \to S$가 함수이며 $x_0 \in S$라 하자. [[recursion-theorem|재귀 정리]]에 의해 $0$ 이상인 모든 정수 $i$에서 $x_{i+1} = f(x_i)$인 $S$의 원소의 수열 $x_0, x_1, x_2, \dots$가 정확히 하나 있다. 이것을 **$x_0$에서 $f$를 되풀이한 수열**이라 한다.

1. (처음 되풀이되는 자리) $0 \le i < j \le N$이고 $x_i = x_j$인 정수 $i$, $j$가 있다. $x_i = x_j$인 $i < j$가 있는 자연수 $j$ 가운데 가장 작은 것을 $J$라 하면, $x_i = x_J$인 $0 \le i < J$는 하나뿐이다. 그 $i$를 $\mu$라 하고 $\lambda = J - \mu$라 하자. $\mu$를 이 수열의 **꼬리의 길이**, $\lambda$를 **주기**라 부른다. $\mu \ge 0$, $\lambda \ge 1$이고 $\mu + \lambda \le N$이다.
2. (수열의 모양)
   - (i) $x_0, x_1, \dots, x_{\mu + \lambda - 1}$은 서로 다르다.
   - (ii) $i \ge \mu$, $j \ge \mu$인 정수 $i$, $j$에서 $x_i = x_j$인 것은 정확히 $\lambda \mid j - i$일 때이다.
   - (iii) $0 \le i < \mu$이고 $j \ge 0$, $j \ne i$이면 $x_i \ne x_j$이다.
   - (iv) $0$ 이상인 모든 정수 $j$에서 $x_j = x_i$인 $0 \le i \le \mu + \lambda - 1$이 있다.
3. (두 배 자리와 견주기) 자연수 $i$에서 $x_i = x_{2i}$인 것은 정확히 $i \ge \mu$이고 $\lambda \mid i$일 때이다. 그런 자연수 $i$ 가운데 가장 작은 것을 $\nu$라 하면
   $$
   \mu \le \nu \le \mu + \lambda \le N
   $$
   이고 $\nu \ge 1$이다. $\mu = 0$이면 $\nu = \lambda$이고, $\mu \ge 1$이면 $\nu \le \mu + \lambda - 1$이다.
4. (플로이드의 방법) $i = 1, 2, 3, \dots$에서 차례로 $x_i = f(x_{i-1})$과 $x_{2i} = f(f(x_{2i-2}))$를 구하고 $x_i = x_{2i}$인지 견주어, 처음으로 같을 때 멈춘다고 하자. 그러면 $i = \nu$에서 멈추고, 그때까지 $f$의 값을 구하는 횟수는 $3\nu$번, 견주는 횟수는 $\nu$번이다. 따라서 $f$의 값을 구하는 횟수는 $3N$번을 넘지 않는다.
:::

:::english
Sets and functions are those of the entries on sets and functions, and finite sets and numbers of elements are those of the entries on finite sets and the uniqueness of the number of elements. For integers $a$, $b$, $a \mid b$ is that of the entry on divisibility.

**Setting.** Let $S$ be a finite set with $N$ elements ($N \ge 1$), let $f : S \to S$ be a function, and let $x_0 \in S$. By the recursion theorem there is exactly one sequence $x_0, x_1, x_2, \dots$ of elements of $S$ with $x_{i+1} = f(x_i)$ for every integer $i \ge 0$. It is called the **sequence obtained by iterating $f$ from $x_0$**.

1. (The first repetition) There are integers $i$, $j$ with $0 \le i < j \le N$ and $x_i = x_j$. If $J$ is the least natural number $j$ for which some $i < j$ has $x_i = x_j$, then there is exactly one $i$ with $0 \le i < J$ and $x_i = x_J$. Call that $i$ $\mu$ and put $\lambda = J - \mu$. We call $\mu$ the **tail length** and $\lambda$ the **period** of the sequence. Then $\mu \ge 0$, $\lambda \ge 1$ and $\mu + \lambda \le N$.
2. (Shape of the sequence)
   - (i) $x_0, x_1, \dots, x_{\mu + \lambda - 1}$ are distinct.
   - (ii) For integers $i \ge \mu$, $j \ge \mu$ we have $x_i = x_j$ exactly when $\lambda \mid j - i$.
   - (iii) If $0 \le i < \mu$, $j \ge 0$ and $j \ne i$, then $x_i \ne x_j$.
   - (iv) For every integer $j \ge 0$ there is $i$ with $0 \le i \le \mu + \lambda - 1$ and $x_j = x_i$.
3. (Comparing with the doubled index) For a natural number $i$ we have $x_i = x_{2i}$ exactly when $i \ge \mu$ and $\lambda \mid i$. If $\nu$ is the least such natural number $i$, then
   $$
   \mu \le \nu \le \mu + \lambda \le N
   $$
   and $\nu \ge 1$. If $\mu = 0$, then $\nu = \lambda$, and if $\mu \ge 1$, then $\nu \le \mu + \lambda - 1$.
4. (Floyd's method) Suppose that for $i = 1, 2, 3, \dots$ in turn we compute $x_i = f(x_{i-1})$ and $x_{2i} = f(f(x_{2i-2}))$, compare $x_i$ with $x_{2i}$, and stop the first time they are equal. Then we stop at $i = \nu$, having computed values of $f$ exactly $3\nu$ times and made $\nu$ comparisons. Hence the number of evaluations of $f$ is at most $3N$.
:::

## 직관

유한집합 안에서만 움직이므로 수열은 언젠가 이미 지나간 점으로 돌아오고, 돌아온 뒤에는 $f$가 같은 길을 되풀이하게 합니다. 처음 $\mu$개의 항은 한 번만 지나가는 꼬리이고, 그 뒤는 $\lambda$개의 항을 같은 차례로 끝없이 되풀이합니다. 그림으로 그리면 그리스 문자 $\rho$처럼 보입니다. 꼬리가 없을 수도 있고($\mu = 0$, 예를 들어 $f$가 전단사일 때), 주기가 $1$일 수도 있습니다($f$의 고정점에 닿은 경우).

되풀이를 알아채는 가장 쉬운 길은 지나간 항을 모두 적어 두고 새 항마다 견주는 것이지만, 그러려면 항을 많이 적어 두어야 합니다. 플로이드의 방법은 한 걸음씩 가는 $x_i$와 두 걸음씩 가는 $x_{2i}$ 두 개만 들고 갑니다. 둘 다 되풀이되는 부분에 들어선 뒤에는 둘 사이의 거리가 한 걸음마다 $1$씩 줄어들므로 한 주기를 다 돌기 전에 만납니다. (3)은 만나는 자리를 정확히 말합니다. 만나는 자리 $\nu$는 처음 되풀이되는 자리 $\mu + \lambda$와 같을 필요는 없지만 그보다 크지 않습니다.

## 증명

:::idea
항 $N + 1$개 $x_0, \dots, x_N$에 비둘기집 원리를 쓴다. $i \ge \mu$에서 $x_{i+\lambda} = x_i$를 귀납으로 보인 뒤, 번호를 $\mu$부터 $\lambda$로 나눈 나머지로 줄인다.
:::

:::hint
$i \ge \mu$이고 $i - \mu = q\lambda + r$, $0 \le r < \lambda$이면 $x_i$는 어느 항과 같은가?
:::

:::hint
(3)에서 $\mu \ge 1$이면 $\mu - 1$을 $\lambda$로 나눈 몫을 $q$라 할 때 $(q + 1)\lambda$는 어디에 있는가?
:::

:::proof
(Z1)은 [[prime-number|소수]]의 진술의 것이다. 재귀 정리는 번호가 $1$부터인 수열을 주므로, $x(1) = x_0$이고 $x(m + 1) = f(x(m))$인 함수 $x : \mathbb{N} \to S$를 잡아 $x_i = x(i + 1)$로 둔다. 이것이 설정의 수열이고, 두 수열이 같은 점화식을 만족하면 귀납으로 같다.

**(1)** $\{0, 1, \dots, N\}$은 원소가 $N + 1$개이고 $S$는 원소가 $N$개이므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $i$를 $x_i$로 보내는 함수 $\{0, \dots, N\} \to S$는 단사가 아니다. 곧 $0 \le i < j \le N$이고 $x_i = x_j$인 $i$, $j$가 있다. 따라서 "$x_i = x_j$인 $i < j$가 있는 자연수 $j$"의 집합은 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 2에 의해 가장 작은 원소 $J \le N$이 있다. $0 \le i < i' < J$이고 $x_i = x_J = x_{i'}$이면 $j = i'$이 $J$보다 작은 그런 자연수가 되어 어긋난다. 따라서 $x_i = x_J$인 $i < J$는 하나뿐이다. $\mu < J$이므로 $\lambda \ge 1$이고 $\mu + \lambda = J \le N$이다.

**(2)** (i) $0 \le i < j \le J - 1$이고 $x_i = x_j$이면 $j$가 $J$보다 작은 그런 자연수가 되어 어긋난다.

먼저 $i \ge \mu$에서 $x_{i+\lambda} = x_i$임을 $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $i = \mu$이면 $x_{\mu+\lambda} = x_J = x_\mu$이다. $x_{i+\lambda} = x_i$이면 $x_{i+1+\lambda} = f(x_{i+\lambda}) = f(x_i) = x_{i+1}$이다. 다시 $t$에 대한 귀납으로, $i \ge \mu$이고 $t \ge 0$이면 $x_{i + t\lambda} = x_i$이다. 이제 $i \ge \mu$에 대하여 $i - \mu$를 $\lambda$로 나눈 [[division-theorem|나눗셈 정리]]의 몫과 나머지를 $q \ge 0$, $r$이라 하면 $0 \le r < \lambda$이고
$$
x_i = x_{(\mu + r) + q\lambda} = x_{\mu + r}
$$
이다. 이 $r$을 "$i$의 나머지"라 부른다.

(ii) $i$, $j \ge \mu$의 나머지를 $r$, $r'$이라 하자. $x_i = x_j$인 것은 $x_{\mu+r} = x_{\mu+r'}$인 것과 같고, $\mu + r$과 $\mu + r'$은 $0$ 이상 $\mu + \lambda - 1$ 이하이므로 (i)에 의해 이것은 $r = r'$인 것과 같다. $i - \mu = q\lambda + r$, $j - \mu = q'\lambda + r'$이면 $j - i = (q' - q)\lambda + (r' - r)$이고 $-\lambda < r' - r < \lambda$이다. $r = r'$이면 $\lambda \mid j - i$이다. 거꾸로 $\lambda \mid j - i$이면 $\lambda \mid r' - r$이고, $-\lambda < r' - r < \lambda$인 $\lambda$의 배수는 $0$뿐이므로 $r = r'$이다.

(iii) $j \le \mu + \lambda - 1$이면 (i)이다. $j \ge \mu + \lambda$이면 $j \ge \mu$이므로 $x_j = x_{\mu + r'}$이고, $\mu + r' \ge \mu > i$이므로 (i)에 의해 $x_{\mu + r'} \ne x_i$이다.

(iv) $j \le \mu + \lambda - 1$이면 $i = j$이고, 그렇지 않으면 $j \ge \mu$이므로 $i = \mu + r'$이다.

**(3)** $i$가 자연수라 하자. $i < \mu$이면 $2i \ne i$이므로 (iii)에 의해 $x_i \ne x_{2i}$이다. $i \ge \mu$이면 $2i \ge \mu$이고, (ii)에 의해 $x_i = x_{2i}$인 것은 정확히 $\lambda \mid 2i - i = i$일 때이다. 따라서 첫 문장이 성립한다.

$\mu = 0$이면 $\lambda$는 $\lambda \ge \mu$이고 $\lambda \mid \lambda$인 자연수이고, $\lambda$의 배수인 자연수는 $\lambda$ 이상이므로 $\nu = \lambda$이다. $\mu \ge 1$이면 $\mu - 1$을 $\lambda$로 나눈 몫을 $q$, 나머지를 $r$이라 하자. $i = (q + 1)\lambda = (\mu - 1 - r) + \lambda$는 $\lambda$의 배수이고, $r \le \lambda - 1$이므로 $i \ge \mu$이며, $r \ge 0$이므로 $i \le \mu + \lambda - 1$이다. 따라서 조건을 만족하는 자연수의 집합은 공집합이 아니고, 정렬 원리의 2에 의해 가장 작은 원소 $\nu$가 있으며 $\mu \le \nu \le \mu + \lambda - 1$이다. $\mu + \lambda \le N$은 (1)이다.

**(4)** $i$번째 되풀이에서 $x_{i-1}$로부터 $x_i$를 구하는 데 $f$의 값을 한 번, $x_{2i-2}$로부터 $x_{2i-1}$, $x_{2i}$를 구하는 데 두 번 구하고, 한 번 견준다. (3)에 의해 $1 \le i < \nu$에서는 $x_i \ne x_{2i}$이고 $i = \nu$에서 같으므로 $i = \nu$에서 멈춘다. 횟수는 $3\nu$와 $\nu$이고, $\nu \le N$이므로 $3\nu \le 3N$이다.
:::

## 예시와 반례

:::example[법 $17$에서 $x^2 + 1$을 $0$부터 되풀이하기]
$S = \{0, 1, \dots, 16\}$이고 $f(x)$는 $x^2 + 1$을 $17$로 나눈 나머지입니다. $x_0 = 0$에서 수열은
$$
0, 1, 2, 5, 9, 14, 10, 16, 2, 5, 9, \dots
$$
입니다. $x_8 = 2 = x_2$이고 그 앞에서는 되풀이가 없으므로 $J = 8$, $\mu = 2$, $\lambda = 6$입니다. $\mu + \lambda = 8 \le 17$입니다. (3)에 의해 $\nu$는 $2$ 이상인 $6$의 배수 가운데 가장 작은 $6$이고, 실제로 $x_6 = 10 = x_{12}$입니다. 플로이드의 방법은 $f$의 값을 $18$번 구하고 멈춥니다.
:::

:::example[꼬리가 없는 경우와 주기가 $1$인 경우]
법 $13$에서 $x^2 + 1$을 $0$부터 되풀이하면 $0, 1, 2, 5, 0, \dots$이어서 $\mu = 0$, $\lambda = 4$, $\nu = 4$입니다. 법 $19$에서는 $0, 1, 2, 5, 7, 12, 12, \dots$이어서 $12$가 고정점이고 $\mu = 5$, $\lambda = 1$, $\nu = 5$입니다.
:::

:::counterexample[견주는 자리를 $x_i$와 $x_{i+1}$로 바꾼 경우]
$x_i$와 $x_{i+1}$만 견주면 $\lambda = 1$일 때만 되풀이를 알아챕니다. 위의 법 $17$의 수열에서는 $x_i = x_{i+1}$인 $i$가 없으므로 이 방법은 끝나지 않습니다. 두 배 자리와 견주는 것은 두 번호의 차 $i$가 계속 커져서 언젠가 $\lambda$의 배수가 되기 때문입니다.
:::

## 확인 질문

:::check[$\nu = \mu + \lambda$가 되는 것은 언제입니까?]
$\mu = 0$이면 $\nu = \lambda = \mu + \lambda$입니다. $\mu \ge 1$이면 (3)에 의해 $\nu \le \mu + \lambda - 1$이므로 $\nu = \mu + \lambda$가 되지 않습니다. 곧 정확히 $\mu = 0$일 때입니다.
:::

:::check[$N = 1$이면 무엇이 정해집니까?]
$S = \{x_0\}$이고 $f(x_0) = x_0$이므로 $x_1 = x_0$입니다. $J = 1$, $\mu = 0$, $\lambda = 1$, $\nu = 1$이고 플로이드의 방법은 $f$의 값을 세 번 구하고 멈춥니다.
:::
