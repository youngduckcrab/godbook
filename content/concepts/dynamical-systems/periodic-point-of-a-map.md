---
title: 주기점과 가장 작은 주기
title_en: Periodic Points and Least Periods
aliases: [주기점, 가장 작은 주기, 주기 궤도, 주기 n인 점, periodic point, least period, prime period, minimal period, periodic orbit]
kind: definition
field: dynamical-systems
msc: ["37C25", "37E15"]
level: undergrad
summary: 몇 번 반복하면 자기 자신으로 돌아오는 점을 주기점, 처음 돌아오는 횟수를 가장 작은 주기라 하고, 주기 n인 점은 늘 가장 작은 주기가 n인 점을 뜻한다. 점이 돌아오는 횟수는 정확히 가장 작은 주기의 배수이다. f 의 주기와 fᵏ 의 주기 사이의 관계를 최대공약수로 구하고, 궤도가 유한집합인 점은 언젠가 주기점에 닿는 점임을 증명한다.
requires: [set, function, function-composition, inverse-function, image-and-preimage, injective-surjective-bijective, mathematical-induction, finite-set, number-of-elements-is-unique, pigeonhole-principle, image-of-finite-set, set-operations, well-ordering-principle, even-and-odd, divisibility, division-theorem, greatest-common-divisor, coprime-divides-product, subset-of-finite-set, power-of-a-real-number, real-number-arithmetic, symmetric-group, orbits-of-a-permutation, adding-or-removing-an-element, iterates-of-a-map]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "10.2절 Fixed and periodic points, (10.12), (10.13), (10.15) 와 그 아래의 Example (p.282), 첫 문단 (p.283)"
    checked: original
    note: "출처는 fⁿ(p) = p 인 점을 'periodic point of period n' 이라 하고, 보통은 n 이 'prime period' 라고 가정한다고 적는다. 이 항목의 '주기 n인 점'은 늘 가장 작은 주기가 n인 점이다. (2)의 '궤도는 정확히 n개의 점으로 되어 있다'는 출처 (10.15) 앞의 문장이고, 출처는 증명을 적지 않는다. 출처의 'eventually periodic' 은 어떤 k 에서 fᵏ(x) 가 주기점이라는 뜻이며, (7)의 오른쪽 조건이다. 예시 '값이 0인 상수함수'는 출처 p.282 의 Example 과 같은 함수이다."
  - ref: du-sharkovsky-proofs
    loc: "2절 Preliminary results, Lemma 1 과 Lemma 3 (p.3)"
    checked: original
    note: "출처 Lemma 1(fᵐ(x₀) = x₀ 이면 가장 작은 주기가 m 을 나눈다)은 (1)의 한 방향이고, Lemma 3 의 (1), (2)가 이 항목의 (4), (5)이다. (4)와 (5)의 증명은 출처와 같은 길(최대공약수로 나눈 두 수가 서로소라는 것, 그리고 (4)를 써서 (5)를 얻는 것)을 간다. 출처는 fⁿ 의 주기 k 인 점의 f 에 대한 주기를 kn/s 로 쓰고, 이 항목은 나눗셈 대신 곱으로 쓴다."
  - ref: mathlib4-dynamics
    loc: "Dynamics/PeriodicPts/Defs.lean: IsPeriodicPt.eq_of_apply_eq (172줄), minimalPeriod (244줄), minimalPeriod_apply_iterate (293줄), iterate_injOn_Iio_minimalPeriod (315줄), minimalPeriod_eq_one_iff_isFixedPt (328줄), isPeriodicPt_iff_minimalPeriod_dvd (358줄), minimalPeriod_iterate_eq_div_gcd (387줄)"
    checked: original
    note: "출처의 형식 증명에서 (1)은 isPeriodicPt_iff_minimalPeriod_dvd, (2)의 '서로 다른 n개'와 '모든 점의 가장 작은 주기가 같다'는 iterate_injOn_Iio_minimalPeriod 와 minimalPeriod_apply_iterate, (4)는 minimalPeriod_iterate_eq_div_gcd 에 있다. 출처는 주기점이 아닌 점의 가장 작은 주기를 0 으로 정하지만, 이 항목은 주기점에만 가장 작은 주기를 정한다."
  - ref: ruette-chaos-on-the-interval
    loc: "1.2.2소절 Trajectory, orbit, periodic point (pp.2–3); 3.2절 Periodic points and transitivity, 첫 문단 (p.36); 3.3절 Sharkovsky's Theorem, Lemma 3.18 과 그 증명 (p.45)"
    checked: original
    note: "출처의 'period' 는 가장 작은 주기를 뜻하고, (1)의 둘째 문장(fⁿ(x) = x 인 것은 정확히 n 이 주기의 배수일 때), 궤도가 서로 다른 p개의 점이라는 것, 주기 궤도의 모든 점의 주기가 같다는 것을 증명 없이 적는다. 출처 p.36 도 [0, 1] 위의 1 − x 를 예로 드는데, 묻는 것(주기점의 조밀)은 다르다. Lemma 3.18 의 i)과 ii)가 이 항목의 (4)와 (5)이고, 증명도 최대공약수로 나눈 수를 써서 약수 관계를 따지는 길이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
반복 $f^n$, 궤도, 고정점, $f$-불변은 [[iterates-of-a-map|함수의 반복과 궤도]]의 것이고, $a \mid b$는 [[divisibility|나누어떨어짐]], $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]]의 것이다. $|A|$는 유한집합 $A$의 [[number-of-elements-is-unique|원소의 개수]]이다. 아래에서 $X$는 집합이고 $f : X \to X$는 함수이다.

**주기점과 가장 작은 주기.** $x \in X$가 $f$의 **주기점**(periodic point)인 것은 정확히 $f^n(x) = x$인 자연수 $n$이 있을 때이다. $x$가 주기점이면 이런 자연수 전체의 집합은 공집합이 아니므로 [[well-ordering-principle|정렬 원리]]에 의해 최소 원소를 갖는다. 그 수를 $f$에 대한 $x$의 **가장 작은 주기**(least period)라 한다. 자연수 $n$에 대하여 "$x$는 **주기 $n$인 점**이다"는 $x$가 주기점이고 가장 작은 주기가 정확히 $n$이라는 뜻이다. $f^n(x) = x$이기만 하고 가장 작은 주기가 $n$보다 작을 수 있을 때는 이 말을 쓰지 않고 등식 $f^n(x) = x$로 쓴다.

**주기 궤도.** 주기점의 궤도를 $f$의 **주기 궤도**(periodic orbit)라 하고, 주기 $n$인 점의 궤도를 **주기 $n$인 주기 궤도**라 한다.

다음이 성립한다.

1. (돌아오는 횟수) $x$가 주기 $n$인 점이면, $0$ 이상인 정수 $m$, $m'$에 대하여 $f^m(x) = f^{m'}(x)$인 것은 정확히 $n \mid m - m'$일 때이다. 특히 $f^m(x) = x$인 것은 정확히 $n \mid m$일 때이다. $x$가 주기 $1$인 점인 것은 정확히 $x$가 $f$의 고정점일 때이다.
2. (주기 궤도의 모양) $x$가 주기 $n$인 점이고 $O$가 $x$의 궤도이면, $x, f(x), \dots, f^{n-1}(x)$는 서로 다르고 $O = \{f^i(x) : 0 \le i \le n - 1\}$이며 $|O| = n$이다. $O$의 모든 원소는 주기 $n$인 점이고 그 궤도는 $O$이다.
3. (서로 다른 주기 궤도) $f$의 서로 다른 두 주기 궤도는 서로소이다.
4. ($f$의 주기에서 $f^k$의 주기로) $x$가 $f$의 주기 $n$인 점이고 $k$가 자연수이면, $n = \gcd(n, k)\,n'$인 자연수 $n'$에 대하여 $x$는 $f^k$의 주기 $n'$인 점이다.
5. ($f^k$의 주기에서 $f$의 주기로) $k$가 자연수이고 $x$가 $f^k$의 주기 $n$인 점이면, $k = gs$이고 $\gcd(n, s) = 1$인 자연수 $g$, $s$가 있어 $x$는 $f$의 주기 $gn$인 점이다.
6. ($k$가 $2$의 거듭제곱일 때) $i \ge 0$이 정수이고 $x$가 $f^{2^i}$의 주기 $n$인 점이라 하자. $n$이 짝수이면 $x$는 $f$의 주기 $2^i n$인 점이다. $n$이 홀수이면 $0 \le j \le i$인 정수 $j$가 있어 $x$는 $f$의 주기 $2^j n$인 점이다.
7. (유한한 궤도) $x \in X$의 궤도가 유한집합인 것은 정확히 $f^k(x)$가 $f$의 주기점인 정수 $k \ge 0$이 있을 때이다. $f$가 단사이면 $x$의 궤도가 유한집합인 것은 정확히 $x$가 주기점일 때이다.
8. (불변인 집합) $A \subseteq X$가 $f$-불변이고 $x \in A$이면, 자연수 $n$에 대하여 $x$가 $f$의 주기 $n$인 점인 것은 정확히 $x$가 $f|_A : A \to A$의 주기 $n$인 점일 때이다.
9. (전단사인 경우) $f$가 전단사이고 $x$가 $f$의 주기점이면 $x$의 궤도는 [[orbits-of-a-permutation|치환의 궤도]] $O_f(x)$와 같다. $X$가 유한집합이고 $f$가 전단사이면 $X$의 모든 원소가 $f$의 주기점이다.
:::

:::english
The iterates $f^n$, orbits, fixed points and $f$-invariance are as in the entry on iterates and orbits of a map; $a \mid b$ is divisibility, and $\gcd$ and coprimality are as in the entry on the greatest common divisor. $|A|$ is the number of elements of a finite set $A$. Throughout, $X$ is a set and $f : X \to X$ is a function.

**Periodic points and least periods.** A point $x \in X$ is a **periodic point** of $f$ exactly when there is a natural number $n$ with $f^n(x) = x$. If $x$ is a periodic point, the set of all such natural numbers is nonempty and so has a least element by the well-ordering principle. This number is called the **least period** of $x$ under $f$. For a natural number $n$, "$x$ is a **point of period $n$**" means that $x$ is a periodic point whose least period is exactly $n$. When we only know that $f^n(x) = x$ and the least period may be smaller than $n$, we do not use this phrase but write the equation $f^n(x) = x$.

**Periodic orbits.** The orbit of a periodic point is called a **periodic orbit** of $f$, and the orbit of a point of period $n$ is called a **periodic orbit of period $n$**.

The following hold.

1. (Times of return) If $x$ is a point of period $n$, then for integers $m, m' \ge 0$ we have $f^m(x) = f^{m'}(x)$ exactly when $n \mid m - m'$. In particular $f^m(x) = x$ exactly when $n \mid m$. The point $x$ is a point of period $1$ exactly when $x$ is a fixed point of $f$.
2. (The shape of a periodic orbit) If $x$ is a point of period $n$ and $O$ is the orbit of $x$, then $x, f(x), \dots, f^{n-1}(x)$ are distinct, $O = \{f^i(x) : 0 \le i \le n - 1\}$, and $|O| = n$. Every element of $O$ is a point of period $n$ and its orbit is $O$.
3. (Distinct periodic orbits) Two distinct periodic orbits of $f$ are disjoint.
4. (From the period under $f$ to the period under $f^k$) If $x$ is a point of period $n$ of $f$ and $k$ is a natural number, then $x$ is a point of period $n'$ of $f^k$, where $n'$ is the natural number with $n = \gcd(n, k)\,n'$.
5. (From the period under $f^k$ to the period under $f$) If $k$ is a natural number and $x$ is a point of period $n$ of $f^k$, then there are natural numbers $g$, $s$ with $k = gs$ and $\gcd(n, s) = 1$ such that $x$ is a point of period $gn$ of $f$.
6. (When $k$ is a power of $2$) Let $i \ge 0$ be an integer and let $x$ be a point of period $n$ of $f^{2^i}$. If $n$ is even, then $x$ is a point of period $2^i n$ of $f$. If $n$ is odd, then there is an integer $j$ with $0 \le j \le i$ such that $x$ is a point of period $2^j n$ of $f$.
7. (Finite orbits) The orbit of $x \in X$ is a finite set exactly when there is an integer $k \ge 0$ such that $f^k(x)$ is a periodic point of $f$. If $f$ is injective, the orbit of $x$ is a finite set exactly when $x$ is a periodic point.
8. (Invariant sets) If $A \subseteq X$ is $f$-invariant and $x \in A$, then for a natural number $n$, the point $x$ is a point of period $n$ of $f$ exactly when it is a point of period $n$ of $f|_A : A \to A$.
9. (The bijective case) If $f$ is a bijection and $x$ is a periodic point of $f$, then the orbit of $x$ equals the orbit $O_f(x)$ of the permutation. If $X$ is a finite set and $f$ is a bijection, then every element of $X$ is a periodic point of $f$.
:::

## 직관

시곗바늘처럼 돌아가는 것에서 "주기"라고 하면 흔히 한 바퀴를 말합니다. 하지만 두 바퀴를 돌아도 제자리이므로, $f^n(x) = x$라는 등식만으로는 $n$이 한 바퀴인지 두 바퀴인지 알 수 없습니다. 그래서 처음 돌아오는 횟수에 따로 이름을 붙입니다. (1)은 제자리에 있는 때가 한 바퀴의 배수뿐이라는 말입니다. 중간에 엉뚱한 때 제자리에 온다면, 나머지를 취해 한 바퀴보다 짧은 바퀴를 만들 수 있기 때문입니다.

(4)와 (5)는 $k$걸음을 한 걸음으로 세면 바퀴의 길이가 어떻게 달라지는지를 말합니다. 점 $12$개가 원형으로 놓여 있고 한 칸씩 가는 바퀴를 생각해 보세요. $8$칸씩 뛰면 $8$, $16$, $24$칸을 갔을 때 처음으로 제자리에 옵니다. $12$와 $8$의 최대공약수 $4$만큼 바퀴가 짧아져서 $12 = 4 \cdot 3$의 $3$이 새 주기입니다.

거꾸로 가는 (5)에는 답이 여럿일 수 있습니다. 두 칸씩 뛰어 세 번 만에 돌아왔다면, 원래 바퀴는 점이 $6$개일 수도 있고 $3$개일 수도 있습니다. 점이 $3$개인 바퀴에서 두 칸씩 뛰어도 세 번 만에 돌아오기 때문입니다. (6)이 $n$의 짝홀을 나누는 까닭이 이것입니다. $n$이 짝수이면 $s$가 $n$과 서로소라는 조건 때문에 답이 하나로 정해집니다.

(7)은 궤도가 유한집합이면 어디선가 같은 점을 다시 만난다는 비둘기집 원리입니다. 다시 만난 점부터는 같은 길을 되풀이합니다. 다만 출발점 자신으로 돌아온다는 보장은 없습니다. 앞에 꼬리가 붙은 고리 모양일 수 있고, $f$가 단사일 때만 꼬리가 사라집니다.

## 성질의 증명

:::proof
[[iterates-of-a-map|함수의 반복과 궤도]]의 (1)을 "지수법칙"이라 부른다.

**1의 증명.** 먼저 $f^n(x) = x$이면 $0$ 이상인 모든 정수 $q$에서 $f^{qn}(x) = x$이다. $q = 0$이면 분명하고, $f^{(q+1)n}(x) = f^{qn}(f^n(x)) = f^{qn}(x)$이므로 귀납법으로 따라 나온다.

$m \ge m'$라 해도 된다(두 수를 바꾸어도 두 조건이 그대로이다). $n \mid m - m'$이면 $m - m' = qn$, $q \ge 0$이므로 $f^m(x) = f^{m'}(f^{qn}(x)) = f^{m'}(x)$이다.

거꾸로 $f^m(x) = f^{m'}(x)$라 하자. $m' \le qn$인 자연수 $q$(예를 들어 $q = m' + 1$)를 잡고 양변에 $f^{qn - m'}$을 적용하면 지수법칙에 의해 $f^{(m - m') + qn}(x) = f^{qn}(x) = x$이고, 왼쪽은 $f^{m - m'}(f^{qn}(x)) = f^{m - m'}(x)$이다. 따라서 $t = m - m' \ge 0$에 대하여 $f^t(x) = x$이다. [[division-theorem|나눗셈 정리]]에 의해 $t = un + r$, $0 \le r < n$인 정수 $u$, $r$이 있다. $u < 0$이면 $un + r \le -n + r < 0$이므로 $u \ge 0$이다. 따라서 $x = f^t(x) = f^r(f^{un}(x)) = f^r(x)$이다. $r \ge 1$이면 $r$은 $f^r(x) = x$이고 $n$보다 작은 자연수가 되어 $n$이 가장 작다는 것에 어긋난다. 그러므로 $r = 0$이고 $n \mid m - m'$이다.

$m' = 0$으로 두면 둘째 문장을 얻는다. $f(x) = x$이면 $1$이 $f^m(x) = x$인 가장 작은 자연수이고, 주기 $1$이면 $f(x) = f^1(x) = x$이다.

**2의 증명.** $0 \le i < j \le n - 1$이면 $0 < j - i < n$이므로 $n \nmid j - i$이고, (1)에 의해 $f^i(x) \ne f^j(x)$이다. 정수 $m \ge 0$을 $m = un + r$, $0 \le r < n$으로 쓰면 $n \mid m - r$이므로 (1)에 의해 $f^m(x) = f^r(x)$이다. 따라서 $O = \{f^i(x) : 0 \le i \le n - 1\}$이고, $i \in \{1, \dots, n\}$에 $f^{i-1}(x)$를 대응시키는 함수가 $\{1, \dots, n\}$에서 $O$로의 전단사이므로 $|O| = n$이다.

$y = f^i(x) \in O$, $0 \le i \le n - 1$이라 하자. 자연수 $m$에 대하여 $f^m(y) = f^{m+i}(x)$이므로, (1)에 의해 $f^m(y) = y$인 것은 정확히 $n \mid m$일 때이다. 그런 자연수 가운데 가장 작은 것은 $n$이므로 $y$는 주기 $n$인 점이다. $y$의 궤도를 $O'$이라 하자. $O$는 $f$-불변이고 $y \in O$이므로 [[iterates-of-a-map|함수의 반복과 궤도]]의 (2)에 의해 $O' \subseteq O$이다. 또 $f^{n-i}(y) = f^n(x) = x$이므로 $x \in O'$이고, 같은 (2)에 의해 $O \subseteq O'$이다. 따라서 $O' = O$이다.

**3의 증명.** $O_1$, $O_2$가 주기 궤도이고 $y \in O_1 \cap O_2$이면, (2)에 의해 $O_1$과 $O_2$는 모두 $y$의 궤도이므로 같다.

**4의 증명.** $g = \gcd(n, k)$라 하고 $n = gn'$, $k = gk'$이라 하자. $n'$, $k'$은 자연수이다. $d$가 $n'$과 $k'$의 양의 공약수이면 $gd$는 $n$과 $k$의 공약수이므로 $gd \le g$이고 $d = 1$이다. 따라서 $\gcd(n', k') = 1$이다. 자연수 $t$에 대하여 지수법칙에 의해 $(f^k)^t(x) = f^{kt}(x)$이므로 (1)에 의해 이것이 $x$인 것은 정확히 $gn' \mid gk't$일 때이고, 정확히 $n' \mid k't$일 때이다. [[coprime-divides-product|서로소인 약수에 관한 정리]]에 의해 이것은 정확히 $n' \mid t$일 때이다. 그런 자연수 $t$ 가운데 가장 작은 것은 $n'$이다.

**5의 증명.** $f^{kn}(x) = (f^k)^n(x) = x$이므로 $x$는 $f$의 주기점이다. 그 가장 작은 주기를 $\ell$, $g = \gcd(\ell, k)$라 하자. (4)에 의해 $\ell = gn$이다. $k = gs$인 자연수 $s$를 잡으면, (4)의 증명에서처럼 $\ell$과 $k$를 $g$로 나눈 $n$과 $s$는 서로소이다.

**6의 증명.** 먼저 자연수 $g$, $s$가 $gs = 2^i$이면 $g = 2^j$, $s = 2^{i-j}$이고 $0 \le j \le i$인 정수 $j$가 있음을 $i$에 대한 귀납법으로 보인다. $i = 0$이면 $g = s = 1$이다. $gs = 2^{i+1}$이면 $gs$가 짝수이고, 홀수끼리의 곱 $(2a + 1)(2b + 1) = 2(2ab + a + b) + 1$은 홀수이므로 $g$나 $s$가 짝수이다. $g = 2g'$이면 $g's = 2^i$이므로 $g' = 2^j$, $s = 2^{i-j}$이고 $g = 2^{j+1}$, $s = 2^{(i+1)-(j+1)}$이다. $s = 2s'$이면 $gs' = 2^i$이므로 $g = 2^j$, $s = 2^{(i+1)-j}$이다.

(5)를 $k = 2^i$에 쓰면 $gs = 2^i$, $\gcd(n, s) = 1$이고 $x$는 $f$의 주기 $gn$인 점이다. 위에 의해 $g = 2^j$, $s = 2^{i-j}$이다. 이것이 $n$이 홀수일 때의 결론이다. $n$이 짝수일 때 $j < i$이면 $s$도 짝수가 되어 $2$가 $n$과 $s$의 공약수이므로 $\gcd(n, s) = 1$에 어긋난다. 따라서 $j = i$이고 주기는 $2^i n$이다.

**7의 증명.** $x$의 궤도 $O$가 유한집합이고 $|O| = N$이라 하자. $i \in \{1, \dots, N + 1\}$에 $f^{i-1}(x) \in O$를 대응시키는 함수는 [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 단사가 아니다. 따라서 $0 \le k < l$이고 $f^k(x) = f^l(x)$인 정수 $k$, $l$이 있고, $f^{l-k}(f^k(x)) = f^k(x)$이므로 $f^k(x)$는 주기점이다. 거꾸로 $y = f^k(x)$가 주기 $n$인 점이라 하자. $m \ge k$이면 $f^m(x) = f^{m-k}(y)$이고 (2)에 의해 이것은 $0 \le i \le n - 1$인 어떤 $i$의 $f^i(y) = f^{k+i}(x)$이다. 따라서 $O = \{f^i(x) : 0 \le i \le k + n - 1\}$이고, 유한집합의 상이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다.

$f$가 단사라 하고 $y = f^k(x)$가 주기 $n$인 점이라 하자. $f^k(f^n(x)) = f^n(y) = y = f^k(x)$이다. $f^k$는 단사이므로($f^0 = i_X$는 단사이고, $f^{k+1}(u) = f^{k+1}(v)$이면 $f$가 단사라는 것에서 $f^k(u) = f^k(v)$이다) $f^n(x) = x$이다. 거꾸로 $x$가 주기점이면 $k = 0$으로 앞 문장을 쓴다.

**8의 증명.** 함수의 반복과 궤도의 (2)에 의해 모든 자연수 $m$에서 $(f|_A)^m(x) = f^m(x)$이므로, 두 함수에서 $x$로 돌아오는 자연수의 집합이 같고 그 최소 원소도 같다.

**9의 증명.** $x$가 주기 $n$인 점이라 하자. 함수의 반복과 궤도의 (6)에 의해 $f^n$은 대칭군 $S_X$에서의 거듭제곱과 같다. $f^n(x) = x$이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (5)에 의해 $O_f(x)$는 유한집합이다. 같은 항목의 (6)의 (i)에 의해 $|O_f(x)|$는 $f^m(x) = x$인 가장 작은 자연수이므로 $n$이고, (6)의 (ii)와 이 항목의 (2)에 의해 $O_f(x) = \{f^i(x) : 0 \le i \le n - 1\}$은 $x$의 궤도이다. $X$가 유한집합이면 $x$의 궤도는 유한집합의 부분집합이므로 [[subset-of-finite-set|유한집합]]이고, $f$가 단사이므로 (7)에 의해 $x$는 주기점이다.
:::

## 예시와 반례

:::example[뒤집기 1 − x]
$f(x) = 1 - x$로 정한 $f : \mathbb{R} \to \mathbb{R}$에서는 $f^2(x) = 1 - (1 - x) = x$입니다. 고정점은 $x = 1 - x$의 해 $\frac12$ 하나이고, 나머지 점은 모두 주기 $2$인 점입니다. $\frac12$도 $f^2\left(\frac12\right) = \frac12$을 만족하지만 주기 $2$인 점이 아니라 주기 $1$인 점입니다.
:::

:::example[값이 0인 상수함수]
모든 $x$에서 $f(x) = 0$인 $f : \mathbb{R} \to \mathbb{R}$의 주기점은 고정점 $0$뿐입니다. $x \ne 0$이면 궤도 $\{x, 0\}$은 유한집합이고 $f(x) = 0$은 주기점이지만, $x$ 자신은 주기점이 아닙니다. $f$가 단사가 아니므로 (7)의 둘째 문장을 쓸 수 없습니다.
:::

:::example[여섯 점의 원형 자리 이동]
$X = \{1, 2, 3, 4, 5, 6\}$에서 $f(i) = i + 1$ ($i \le 5$), $f(6) = 1$이면 모든 점이 주기 $6$인 점입니다. $k$를 바꾸며 $f^k$의 주기를 (4)로 구하면 다음과 같습니다.

- $k = 2$: $\gcd(6, 2) = 2$이므로 주기 $3$입니다. 실제로 $1 \to 3 \to 5 \to 1$입니다.
- $k = 4$: $\gcd(6, 4) = 2$이므로 주기 $3$입니다. $1 \to 5 \to 3 \to 1$입니다.
- $k = 5$: $\gcd(6, 5) = 1$이므로 주기 $6$입니다.
- $k = 6$: $f^6$은 항등함수이고 모든 점의 주기는 $1$입니다.
:::

:::counterexample[두 번 반복의 주기가 같은 두 함수]
$f^2$의 주기 $3$인 점이 $f$의 주기 몇인 점인지는 $f^2$만으로 정해지지 않습니다. 위의 여섯 점의 자리 이동에서 $1$은 $f^2$의 주기 $3$인 점이고 $f$의 주기 $6$인 점입니다. 반면 $Y = \{1, 2, 3\}$에서 $h(1) = 2$, $h(2) = 3$, $h(3) = 1$이면 $h^2$에서 $1 \to 3 \to 2 \to 1$이므로 $1$은 $h^2$의 주기 $3$인 점이고, $h$의 주기도 $3$입니다. (6)에서 $i = 1$, $n = 3$일 때 $j = 1$과 $j = 0$이 모두 일어나는 것입니다.
:::

## 확인 질문

:::check[두 등식에서 고정점 끌어내기]
$f^{10}(x) = x$이고 $f^{21}(x) = x$이면 $x$는 어떤 점일까요?

---

$x$는 주기점이고, 그 가장 작은 주기 $n$은 (1)에 의해 $10$과 $21$을 모두 나눕니다. $\gcd(10, 21) = 1$이므로 $n = 1$이고 $x$는 고정점입니다.
:::

:::check[네 번 반복의 주기]
$x$가 $f^4$의 주기 $6$인 점이면 $f$의 주기 몇인 점일까요? $f^4$의 주기 $5$인 점이면 어떨까요?

---

$4 = 2^2$이므로 (6)을 씁니다. $6$은 짝수이므로 $f$의 주기는 $4 \cdot 6 = 24$ 하나로 정해집니다. (4)로 다시 확인하면 $\gcd(24, 4) = 4$이고 $24 = 4 \cdot 6$입니다. $5$는 홀수이므로 $5$, $10$, $20$ 가운데 하나입니다. 세 값 모두 (4)로 $f^4$의 주기를 구하면 $5$가 됩니다.
:::
