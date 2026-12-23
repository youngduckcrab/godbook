---
title: 이동 사상과 그 주기점
title_en: The Shift Map and Its Periodic Points
aliases: [이동 사상, 자리 옮김, 전체 이동, shift map, full shift, one-sided shift]
kind: theorem
field: dynamical-systems
msc: ["37B10", "37C25"]
level: undergrad
summary: 글자의 무한 열에서 첫 글자를 지우고 나머지를 한 자리씩 당기는 함수를 이동 사상이라 한다. 이 함수가 연속인 전사이고, n번 반복해 제자리로 오는 열이 정확히 N 의 n제곱 개이며, 주기점 전체가 조밀하고, 궤도가 조밀한 열을 식으로 적을 수 있다는 것을 증명한다.
requires: [fermats-little-theorem, set, function, number-of-functions, image-and-preimage, injective-surjective-bijective, mathematical-induction, well-ordering-principle, even-and-odd, divisibility, division-theorem, prime-number, finite-set, number-of-elements-is-unique, counting-by-fibres, sum-over-a-finite-set, subset-of-finite-set, power-of-a-real-number, real-order-axioms, order-properties-of-reals, metric-space, open-ball, topological-space, lipschitz-map, uniformly-continuous-map, dense-subset, closure-by-neighborhoods, separable-normed-space, pairing-of-natural-numbers, iterates-of-a-map, periodic-point-of-a-map, space-of-infinite-sequences-of-letters]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "11.4절 Cantor sets and the tent map, (11.25) (p.300); 11.5절 Symbolic dynamics, (11.29), (11.30), Lemma 11.8, Lemma 11.9 (p.303), Problem 11.10 (p.306); 11.5절, Lemma 11.10 (p.304)"
    checked: original
    note: "출처의 σ 가 이 항목의 shift 이다. 출처는 거리가 달라 (11.30)의 상수가 N 이고, 이 항목의 거리로는 상수가 2 이다. Lemma 11.8 은 σⁿ(x) = x 의 해가 Nⁿ 개라는 것과 주기점의 조밀을 보인다. 조밀한 궤도를 출처의 Lemma 11.9 는 길이 1, 2, 3, … 의 낱말을 모두 차례로 이어 붙여 만들고, 이 항목은 명시한 조밀한 수열의 항에서 점점 긴 앞부분을 잘라 이어 붙인다. 출처의 열은 예시 '낱말을 사전 순서로 이어 붙인 열'에 있다. (4)와 같은 셈을 출처는 이어 놓을 수 있는 글자의 짝을 행렬 A 로 제한한 열에도 하여, Lemma 11.10 에서 그 개수를 Aⁿ 의 대각합으로 적는다. Problem 11.10 은 fⁿ 의 고정점의 개수를 계수로 하는 급수의 지수함수로 제타 함수를 정하고, 그런 제한된 이동 사상에서 그것이 1/det(I − zA) 임을 보이라고 한다."
  - ref: ruette-chaos-on-the-interval
    loc: "5장, Definition 5.13 (p.113)"
    checked: original
    note: "글자가 0, 1 둘일 때의 이동 사상을 'full shift on two letters' 라 부른다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절 Entropy of classical dynamical systems, (12.6) (p.114)"
    checked: original
    note: "출처는 유한집합 A 의 원소의 무한 열에서 (Ss)ₙ = sₙ₊₁ 로 정한 S 를 'unilateral shift' 라 부른다. 번호가 0 부터인 것만 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$은 자연수이고 $E = \{1, \dots, N\}^{\mathbb{N}}$은 [[space-of-infinite-sequences-of-letters|글자 1, …, N 의 무한 열의 공간]]이다. 거리 $d$, 낱말, $[w]$와 조밀한 수열 $(c^{(i)})$는 그 항목의 것이고, 반복 $f^n$과 궤도는 [[iterates-of-a-map|함수의 반복과 궤도]], 주기점과 "주기 $n$인 점"은 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다.

**이동 사상.** $s \in E$에 대하여 $k$번째 글자가 $s_{k+1}$인 열을 $\operatorname{shift}(s)$로 쓴다. 이렇게 정한 함수 $\operatorname{shift} : E \to E$를 **이동 사상**(shift map)이라 한다. 곧 $\operatorname{shift}(s)_k = s_{k+1}$이다.

**되풀이되는 열.** $n$이 자연수이고 $w$가 길이 $n$인 낱말일 때, $w$를 끝없이 이어 붙인 열을 $w^{\infty}$로 쓴다. 자연수 $k$마다 $n \mid k - r$이고 $1 \le r \le n$인 정수 $r$이 정확히 하나 있고, $w^{\infty}$의 $k$번째 글자는 $w_r$이다.

다음이 성립한다. 아래에서 $s, t \in E$이다.

1. (반복) $0$ 이상인 모든 정수 $n$과 자연수 $k$에서 $\operatorname{shift}^n(s)_k = s_{k+n}$이다.
2. (연속) $d(\operatorname{shift}(s), \operatorname{shift}(t)) \le 2\,d(s, t)$이다. 따라서 $\operatorname{shift}$는 [[lipschitz-map|립시츠 사상]]이고, 고르게 연속이며 연속이다.
3. (전사와 낱말 지우기) $w$가 길이 $n \ge 0$인 낱말이면 $\operatorname{shift}^n([w]) = E$이다. 특히 $\operatorname{shift}$는 전사이다. $E$의 모든 점 $t$에 대하여 $\operatorname{shift}(s) = t$인 $s$는 정확히 $N$개이다. 따라서 $\operatorname{shift}$가 단사인 것은 정확히 $N = 1$일 때이다.
4. (제자리로 오는 열) 자연수 $n$에 대하여 $\operatorname{shift}^n(s) = s$인 것은 정확히 $w = (s_1, \dots, s_n)$에 대하여 $s = w^{\infty}$일 때이다. 길이 $n$인 낱말 $w$에 $w^{\infty}$를 대응시키는 함수는 길이 $n$인 낱말 전체의 집합에서 $\{s \in E : \operatorname{shift}^n(s) = s\}$로의 전단사이고, 이런 $s$는 정확히 $N^n$개이다.
5. (주기 $n$인 점의 개수) 주기 $n$인 점은 유한 개이다. 그 개수를 $\nu(n)$이라 하고 $n$의 양의 약수 전체의 집합을 $\operatorname{Div}(n)$이라 하면 모든 자연수 $n$에서
   $$
   \sum_{e \in \operatorname{Div}(n)} \nu(e) = N^n
   $$
   이다. $n \mid \nu(n)$이고, 주기 $n$인 주기 궤도는 $n^{-1}\nu(n)$개이다. $N \ge 2$이면 모든 자연수 $n$에서 $\nu(n) \ge 1$이다.
6. (주기점의 조밀) $\operatorname{shift}$의 주기점 전체의 집합은 $E$에서 조밀하다.
7. (조밀한 궤도) 자연수 $i$에 대하여 $T_i = \dfrac{i(i - 1)}{2}$로 두면 $T_i$는 $0$ 이상인 정수이고, 자연수 $k$마다 $T_i < k \le T_{i+1}$인 자연수 $i$가 정확히 하나 있다. 그 $i$에 대하여
   $$
   s^*_k = c^{(\kappa_1(i))}_{k - T_i}
   $$
   로 정한 $s^* \in E$의 궤도는 $E$에서 조밀하다. $\kappa_1$은 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. 곧 $s^*$는 $i = 1, 2, 3, \dots$의 차례로 $c^{(\kappa_1(i))}$의 처음 $i$글자를 이어 붙인 열이다.
:::

:::english
Let $N$ be a natural number and let $E = \{1, \dots, N\}^{\mathbb{N}}$ be the space of infinite sequences over the letters $1, \dots, N$. The metric $d$, words, the sets $[w]$ and the dense sequence $(c^{(i)})$ are those of that entry; the iterates $f^n$ and orbits are as in the entry on iterates and orbits of a map, and periodic points and "points of period $n$" are as in the entry on periodic points and least periods.

**The shift map.** For $s \in E$ we write $\operatorname{shift}(s)$ for the sequence whose $k$-th letter is $s_{k+1}$. The function $\operatorname{shift} : E \to E$ so defined is called the **shift map**. Thus $\operatorname{shift}(s)_k = s_{k+1}$.

**Repeating sequences.** Let $n$ be a natural number and $w$ a word of length $n$. We write $w^{\infty}$ for the sequence obtained by repeating $w$ forever. For each natural number $k$ there is exactly one integer $r$ with $n \mid k - r$ and $1 \le r \le n$, and the $k$-th letter of $w^{\infty}$ is $w_r$.

The following hold. Here $s, t \in E$.

1. (Iterates) $\operatorname{shift}^n(s)_k = s_{k+n}$ for all integers $n \ge 0$ and all natural numbers $k$.
2. (Continuity) $d(\operatorname{shift}(s), \operatorname{shift}(t)) \le 2\,d(s, t)$. Hence $\operatorname{shift}$ is a Lipschitz map, and it is uniformly continuous and continuous.
3. (Surjectivity and deleting a word) If $w$ is a word of length $n \ge 0$, then $\operatorname{shift}^n([w]) = E$. In particular $\operatorname{shift}$ is surjective. For every point $t$ of $E$ there are exactly $N$ points $s$ with $\operatorname{shift}(s) = t$. Hence $\operatorname{shift}$ is injective exactly when $N = 1$.
4. (Sequences that return) For a natural number $n$, we have $\operatorname{shift}^n(s) = s$ exactly when $s = w^{\infty}$ for $w = (s_1, \dots, s_n)$. The function sending a word $w$ of length $n$ to $w^{\infty}$ is a bijection from the set of words of length $n$ onto $\{s \in E : \operatorname{shift}^n(s) = s\}$, and there are exactly $N^n$ such $s$.
5. (The number of points of period $n$) There are finitely many points of period $n$. Write $\nu(n)$ for their number and $\operatorname{Div}(n)$ for the set of positive divisors of $n$. Then for every natural number $n$
   $$
   \sum_{e \in \operatorname{Div}(n)} \nu(e) = N^n.
   $$
   Moreover $n \mid \nu(n)$, and there are $n^{-1}\nu(n)$ periodic orbits of period $n$. If $N \ge 2$, then $\nu(n) \ge 1$ for every natural number $n$.
6. (Density of periodic points) The set of all periodic points of $\operatorname{shift}$ is dense in $E$.
7. (A dense orbit) For a natural number $i$ put $T_i = \dfrac{i(i - 1)}{2}$. Then $T_i$ is an integer with $T_i \ge 0$, and for each natural number $k$ there is exactly one natural number $i$ with $T_i < k \le T_{i+1}$. Define $s^* \in E$ by
   $$
   s^*_k = c^{(\kappa_1(i))}_{k - T_i}
   $$
   for that $i$. Then the orbit of $s^*$ is dense in $E$. Here $\kappa_1$ is as in the entry on the bijection between ℕ × ℕ and ℕ. In other words, $s^*$ is obtained by joining the first $i$ letters of $c^{(\kappa_1(i))}$ for $i = 1, 2, 3, \dots$ in this order.
:::

## 직관

끝없는 띠에 글자가 적혀 있고, 우리는 창 너머로 맨 앞의 몇 글자만 또렷이 봅니다. 이동 사상은 띠를 한 칸 당깁니다. 맨 앞의 글자는 사라지고, 흐릿하던 뒤쪽 글자가 한 칸씩 앞으로 옵니다. 처음에 백 번째 글자만 달라 거의 구별되지 않던 두 띠도, 아흔아홉 번 당기면 맨 앞에서 갈라져 거리가 $1$이 됩니다. (2)의 상수 $2$는 한 번 당길 때 거리가 많아야 두 배로 커진다는 뜻입니다. 둘째 글자에서 갈라지던 두 열이 첫 글자에서 갈라지게 될 때 $\frac12$이 $1$이 됩니다.

$n$번 당겨도 그대로라면 $1$번째 글자와 $n + 1$번째 글자가 같고, $2$번째와 $n + 2$번째가 같습니다. 그러니 처음 $n$글자가 되풀이될 수밖에 없고, 그 $n$글자는 마음대로 정할 수 있어 모두 $N^n$가지입니다. 이 가운데에는 $1212$처럼 더 짧은 $12$를 되풀이한 것도 섞여 있습니다. 그래서 주기가 정확히 $n$인 점을 세려면 $n$의 약수마다 나누어 담아야 하고, 그것이 (5)의 등식입니다.

주기점이 조밀하다는 것은 어떤 열이든 처음 $n$글자를 잘라 되풀이하면 가까운 주기점이 된다는 뜻입니다. 조밀한 궤도는 반대로 모든 낱말을 어딘가에 담은 열에서 나옵니다. 원하는 낱말이 맨 앞에 올 때까지 띠를 당기면 되기 때문입니다. (7)은 그런 열 하나를 끝까지 식으로 적어 둔 것입니다.

## 증명

:::idea
$\operatorname{shift}^n(s)$의 $k$번째 글자가 $s_{k+n}$이라는 것 하나로 모든 것을 글자의 자리에 관한 말로 바꾼다. 개수는 되돌아오는 열을 가장 작은 주기에 따라 나누어 센다. 조밀한 궤도는 조밀한 수열의 항마다 점점 긴 앞부분이 끝없이 나오도록 이어 붙여 만든다.
:::

:::hint
(7)에서 낱말 $w$가 주어지면 $w$로 시작하는 항 $c^{(m)}$이 있다. $\kappa_1(i) = m$이면서 $i$가 $w$의 길이 이상인 $i$를 찾아보라.
:::

:::proof
[[space-of-infinite-sequences-of-letters|무한 열의 공간]] 항목을 "앞 항목"이라 부른다. 진술의 $w^{\infty}$에서, $k - 1$을 $n$으로 나눈 나머지에 $1$을 더한 수가 조건을 만족하는 하나뿐인 $r$이라는 것은 [[division-theorem|나눗셈 정리]]이다.

**1의 증명.** $n = 0$이면 분명하다. $n$에서 성립하면 $\operatorname{shift}^{n+1}(s)_k = \operatorname{shift}(\operatorname{shift}^n(s))_k = \operatorname{shift}^n(s)_{k+1} = s_{k+1+n}$이다.

**2의 증명.** $\operatorname{shift}(s) = \operatorname{shift}(t)$이면 왼쪽이 $0$이다. 그렇지 않으면 $s \ne t$이다. $m = m(s, t)$를 두 열이 처음 갈라지는 자리라 하자. $m = 1$이면 $d(s, t) = 1$이고 왼쪽은 $1$ 이하이다. $m \ge 2$이면 두 열을 한 자리씩 당긴 것은 $m - 1$번째 글자에서 처음 갈라지므로 왼쪽은 $\frac{1}{m - 1}$이다. $m \ge 2$에서 $m \le 2(m - 1)$이므로 $\frac{1}{m - 1} \le \frac{2}{m}$이다. 나머지는 [[lipschitz-map|립시츠 사상]]의 (3)이다.

**3의 증명.** $t \in E$이고 $w$가 길이 $n$인 낱말이면, $k \le n$에서 $w_k$이고 $k > n$에서 $t_{k-n}$인 열 $s$는 $[w]$의 원소이고 (1)에 의해 $\operatorname{shift}^n(s) = t$이다. $\operatorname{shift}(s) = t$라는 것은 모든 $k$에서 $s_{k+1} = t_k$라는 것이므로, 이런 $s$는 첫 글자로 정해지고 첫 글자는 $N$개의 글자 가운데 무엇이어도 된다.

**4의 증명.** $w$가 길이 $n$인 낱말이면 $k$와 $k + n$에는 같은 $r$이 짝지어지므로 (1)에 의해 $\operatorname{shift}^n(w^{\infty}) = w^{\infty}$이다. 거꾸로 $\operatorname{shift}^n(s) = s$이면 (1)에 의해 모든 자연수 $k$에서 $s_{k+n} = s_k$이다. $k = r + qn$, $1 \le r \le n$, $q \ge 0$으로 쓰면 $q$에 대한 귀납법으로 $s_k = s_r$이므로 $s = (s_1, \dots, s_n)^{\infty}$이다. $w^{\infty}$의 처음 $n$글자는 $w$이므로 문제의 함수는 단사이고, 방금 보인 것에 의해 전사이다. 길이 $n$인 낱말은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $N^n$개이다.

**5의 증명.** $A_n = \{s \in E : \operatorname{shift}^n(s) = s\}$라 하자. (4)에 의해 $|A_n| = N^n$이다. 주기 $n$인 점은 모두 $A_n$에 속하므로 [[subset-of-finite-set|유한 개]]이다. $A_n$의 원소는 주기점이고, [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (1)에 의해 가장 작은 주기가 $n$의 약수이다. 거꾸로 $e \in \operatorname{Div}(n)$이면 주기 $e$인 점은 같은 (1)에 의해 $A_n$에 속한다. 따라서 $A_n$의 원소에 그 가장 작은 주기를 대응시키는 함수 $A_n \to \operatorname{Div}(n)$의 $e$ 위의 섬유는 주기 $e$인 점 전체이고 원소가 $\nu(e)$개이다. $\operatorname{Div}(n)$은 $\{1, \dots, n\}$의 부분집합이므로 유한집합이고, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 등식을 얻는다.

주기 $n$인 점에 그 궤도를 대응시키는 함수를 생각하자. 주기점과 가장 작은 주기의 (2)에 의해 주기 $n$인 주기 궤도는 주기 $n$인 점 $n$개로 되어 있고 그 모든 점의 궤도가 자신이므로, 이 함수의 섬유는 모두 원소가 $n$개이다. 주기 $n$인 점이 유한 개이므로 주기 $n$인 주기 궤도도 유한 개이고, 그 개수를 $q$라 하면 섬유로 나누어 세기의 (3)에 의해 $\nu(n) = qn$이다.

$N \ge 2$이면 첫 글자가 $2$이고 나머지 글자가 $1$인 길이 $n$인 낱말 $w$를 잡는다. $w^{\infty}$에서 글자 $2$가 나오는 자리는 정확히 $n \mid k - 1$인 $k$이다. $\operatorname{shift}^m(w^{\infty}) = w^{\infty}$인 자연수 $m$에 대하여 $m + 1$번째 글자가 첫 글자 $2$와 같으므로 $n \mid m$이고 $m \ge n$이다. 따라서 $w^{\infty}$는 주기 $n$인 점이다.

**6의 증명.** $U$가 공집합이 아닌 열린집합이면 앞 항목의 (3)에 의해 $[(s_1, \dots, s_n)] \subseteq U$인 $s \in U$와 자연수 $n$이 있다. (4)에 의해 $(s_1, \dots, s_n)^{\infty}$는 $U$에 속하는 주기점이다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 주기점 전체는 조밀하다.

**7의 증명.** $i$와 $i - 1$ 가운데 하나는 짝수이므로 $T_i$는 정수이고, $T_1 = 0$, $T_{i+1} = T_i + i$이다. 따라서 $T_1 < T_2 < T_3 < \cdots$이고 $T_{i+1} \ge i$이다. 자연수 $k$에 대하여 $k \le T_{i+1}$인 자연수 $i$가 있으므로($i = k$) 그 가운데 가장 작은 것을 잡는다. $i = 1$이면 $T_1 = 0 < k$이고, $i \ge 2$이면 $i$가 가장 작다는 것에서 $T_i < k$이다. $T_i$가 순증가하므로 이런 $i$는 하나뿐이다. $1 \le k - T_i \le i$이므로 $s^*$가 정해진다.

$1 \le r \le i$이면 $k = T_i + r$은 $T_i < k \le T_{i+1}$을 만족하므로, (1)에 의해 $\operatorname{shift}^{T_i}(s^*)$의 $r$번째 글자는 $c^{(\kappa_1(i))}_r$이다. 곧 $\operatorname{shift}^{T_i}(s^*)$와 $c^{(\kappa_1(i))}$는 처음 $i$글자가 같다.

$U$가 공집합이 아닌 열린집합이라 하고, $[(s_1, \dots, s_n)] \subseteq U$인 $s \in U$와 자연수 $n$을 잡는다. $[(s_1, \dots, s_n)]$은 $B(s, 1/n)$이고 $(c^{(m)})$은 조밀한 수열이므로 $c^{(m)} \in [(s_1, \dots, s_n)]$인 자연수 $m$이 있다. [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 짝짓기 함수 $\pi$로 $i = \pi(m, n)$이라 하면 $\kappa_1(i) = m$이고, 그 항목의 (4)에 의해 $i \ge n$이다. 따라서 $\operatorname{shift}^{T_i}(s^*)$는 $c^{(m)}$과 처음 $n$글자가 같고 $U$에 속한다. $s^*$의 궤도가 공집합이 아닌 모든 열린집합과 만나므로 조밀하다.
:::

## 예시와 반례

:::example[글자가 둘일 때 주기점의 개수]
$N = 2$이면 (5)의 등식을 $n = 1$부터 차례로 풀어 $\nu(n)$을 얻습니다. $\nu(1) = 2$, $\nu(2) = 4 - 2 = 2$, $\nu(3) = 8 - 2 = 6$, $\nu(4) = 16 - 2 - 2 = 12$, $\nu(5) = 32 - 2 = 30$, $\nu(6) = 64 - 2 - 2 - 6 = 54$입니다. 주기 궤도의 개수는 이것을 $n$으로 나눈 $2, 1, 2, 3, 6, 9$입니다. 예를 들어 주기 $3$인 궤도 둘은 $(1, 1, 2)^{\infty}$의 궤도와 $(1, 2, 2)^{\infty}$의 궤도입니다.
:::

:::example[소수 주기와 페르마의 소정리]
$p$가 소수이면 $p$의 양의 약수는 $1$과 $p$뿐이므로 $\nu(p) = N^p - \nu(1) = N^p - N$입니다. (5)에 의해 $p$가 $\nu(p)$를 나누므로 $p \mid N^p - N$입니다. 자연수 $N$에 대한 [[fermats-little-theorem|페르마의 소정리]]가 주기 궤도를 세는 것만으로 나옵니다.
:::

:::example[낱말을 사전 순서로 이어 붙인 열]
$N = 2$일 때 길이 $1$인 낱말 전부, 길이 $2$인 낱말 전부, 길이 $3$인 낱말 전부, …를 길이마다 사전 순서로 이어 붙이면
$$
\begin{gathered}
1\ 2\ \ 11\ 12\ 21\ 22 \\
111\ 112\ 121\ 122 \\
211\ 212\ 221\ 222\ \cdots
\end{gathered}
$$
처럼 시작하는 열이 됩니다. 모든 낱말이 어딘가에 나오므로 이 열의 궤도도 조밀합니다. (7)의 열은 같은 발상이고, 몇 번째 글자가 무엇인지를 식으로 적기 쉽게 토막의 길이를 $1, 2, 3, \dots$으로 정했습니다.
:::

:::counterexample[주기점이 아니면서 궤도가 조밀하지 않은 열]
$N = 2$일 때 첫 글자만 $2$이고 나머지가 모두 $1$인 열 $s$를 봅시다. $\operatorname{shift}(s)$는 모든 글자가 $1$인 고정점이므로 궤도는 두 점뿐이고 조밀하지 않습니다. $s$ 자신으로는 돌아오지 않으므로 $s$는 주기점도 아닙니다. $\operatorname{shift}$가 단사가 아니어서 생기는 일입니다.
:::

## 확인 질문

:::check[글자가 셋일 때 주기 4인 궤도]
$N = 3$이면 주기 $4$인 주기 궤도는 몇 개일까요?

---

$\nu(1) = 3$이고 $\nu(2) = 9 - 3 = 6$입니다. $4$의 양의 약수는 $1, 2, 4$이므로 $\nu(4) = 81 - 3 - 6 = 72$이고, 궤도는 $72 \div 4 = 18$개입니다.
:::

:::check[상수 2가 꼭 필요한 두 열]
$N \ge 2$일 때 (2)의 부등식에서 등호가 성립하는, 서로 다른 두 열을 찾아보세요.

---

둘째 글자에서 처음 갈라지는 두 열이면 됩니다. 예를 들어 $1, 1, 1, \dots$과 $1, 2, 1, 1, \dots$의 거리는 $\frac12$이고, 한 자리씩 당기면 첫 글자부터 달라 거리가 $1 = 2 \cdot \frac12$입니다.
:::
