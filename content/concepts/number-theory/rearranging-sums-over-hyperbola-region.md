---
title: 곱이 x 이하인 쌍 위의 복소수 합
title_en: Complex Sums over Pairs with Product at Most x
aliases: [쌍곡선 아래의 합, 쌍곡선 나누기, 디리클레 쌍곡선법, 합의 순서 바꾸기, Dirichlet hyperbola method, sums over the hyperbola region]
kind: theorem
field: number-theory
msc: ["11A25"]
level: undergrad
summary: 곱이 x 이하인 자연수의 쌍 (a, b) 위의 복소수 합을 곱 ab 로, 첫째 성분으로, 둘째 성분으로 묶어 세 가지 반복 합으로 쓴다. x ≥ 1 이고 K 가 √x 의 바닥이면 그 합은 a ≤ K 인 쌍의 합과 b ≤ K < a 인 쌍의 합으로 겹침 없이 나뉘고, 두 성분이 같은 쌍은 늘 첫째 조각에 든다. 곱이 m 인 쌍 위의 합은 m 의 약수 위의 합이고, x/d 의 로그를 d ≤ x 에서 더한 것은 x − 1 이하이다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, prime-number, floor-function, square-root-exists, finite-set, function, injective-surjective-bijective, divisor-pairs, complex-field, complex-finite-sum, sum-over-a-finite-set-in-an-abelian-group, finite-sum-of-reals, linearity-and-order-of-finite-sums, natural-logarithm, laws-of-logarithm, bounds-for-log-factorial]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:404117, dvdsflsumcom; set.mm:404167, fsumfldivdiag; set.mm:414929, dchrisum0lem1; set.mm:415106, dchrisum0lem2; set.mm:415178, dchrisum0lem3; set.mm:405592, logfacrlim2"
    checked: original
    note: "dvdsflsumcom(set.mm:404117)의 주석은 'A sum commutation from sum_ n <_ A , sum_ d || n , B ( n , d ) to sum_ d <_ A , sum_ m <_ A / d , B ( n , d m )' 이라고 적고, 진술은 1 부터 ⌊A⌋ 까지의 n 과 n 의 양의 약수 d 위의 이중합을 1 부터 ⌊A⌋ 까지의 d 와 1 부터 ⌊A/d⌋ 까지의 m 위의 이중합으로 바꾼다. fsumfldivdiag(set.mm:404167)는 Σ_{n=1}^{⌊A⌋} Σ_{m=1}^{⌊A/n⌋} B = Σ_{m=1}^{⌊A⌋} Σ_{n=1}^{⌊A/m⌋} B 를 진술하고, 주석은 그 까닭을 'it can be written as the manifestly symmetric sum over those <. m , n >. such that m x. n <_ A' 라고 적는다. 이 항목의 (1)과 (3)이 이 두 정리의 내용을 곱이 x 이하인 쌍의 집합 위의 합으로 함께 진술한 것이다. dchrisum0lem2(set.mm:415106)와 dchrisum0lem1(set.mm:414929)은 바깥 첨자 m 이 ⌊x⌋ 이하인 부분과 ⌊x⌋ + 1 부터 ⌊x²⌋ 까지인 부분의 이중합을 따로 어림하고, dchrisum0lem3(set.mm:415178)이 m 이 ⌊x²⌋ 이하인 합 전체를 다룬다(출처의 x² 이 이 항목의 x 에 해당한다). 이 항목의 (2)는 바깥 첨자가 아니라 두 성분 가운데 어느 쪽이 ⌊√x⌋ 이하인가로 나눈다. logfacrlim2(set.mm:405592)는 주석 'Write out ~ logfacrlim as a sum of logs.' 대로, x → ∞ 일 때 Σ_{n=1}^{⌊x⌋} ln(x/n)/x 가 1 로 수렴한다는 것이다. (4)는 같은 합을 모든 x ≥ 1 에서 x − 1 이하로 어림한 것이고, 이 상수는 이 항목이 정했다."
  - ref: oi-wiki-arithmetic-functions
    loc: "Dirichlet 双曲线法, hyperbola.md:7–27, 33, 73"
    checked: original
    note: "출처(hyperbola.md:7 의 절 제목 'Dirichlet 双曲线法')는 산술함수 f, g 의 디리클레 곱 h = f ∗ g 의 부분합 H(n) = Σ_{k=1}^{n} h(k) 를 Σ_{k=1}^{n} Σ_{xy=k} f(x)g(y) 로 쓰고(hyperbola.md:11–15), 이것을 쌍곡선 xy = n 아래의 격자점 (x, y) 에 무게 f(x)g(y) 를 준 합으로 본다(17행). 21–25행은 쌍곡선 위의 점 (x₀, y₀) 에서 x ≤ x₀ 인 부분과 y ≤ y₀ 인 부분의 합을 더하고 둘이 겹치는 직사각형 부분 F(⌊x₀⌋)G(⌊y₀⌋) 을 빼는 포함배제의 식을 적고, 27행은 (x₀, y₀) 가 쌍곡선 위의 아무 점이어도 된다고 적으며, 33행은 산술 평균과 기하 평균의 부등식으로 x₀ = y₀ = √n 일 때 계산 시간이 가장 짧다고 한다. 73행은 ⌊n/⌊√n⌋⌋ ≥ ⌊√n⌋ 을 적는다. 이 항목은 무게 f(x)g(y) 대신 아무 복소숫값 함수 t 를 쓰고, (2)는 실수 x 와 x₀ = y₀ = √x 에서, 포함배제 대신 둘째 조각을 첫째 성분이 ⌊√x⌋ 보다 큰 쌍으로 잡아 겹침 없이 나눈다. (2)의 (ii)의 K ≤ ⌊x/a⌋ 는 출처 73행의 부등식을 a ≤ K 로 넓힌 것이다. 예시 '두 조각을 모두 1 부터 세면'의 겹침은 출처의 식이 빼는 직사각형 부분이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 유리화 증명과 쌍곡선 나누기 통독, C₀ 와 어림을 N < 3000 에서 수치로 확인"
updated: 2026-12-17
---

:::statement
실수의 계산과 나눗셈 $x/a$는 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이며, 정수의 순서 (Z1)–(Z3)은 [[prime-number|소수]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], 제곱근 $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]], $\operatorname{Div}(m)$, $\operatorname{Div}_2(m)$과 곱이 $x$ 이하인 쌍의 집합 $H(x)$는 [[divisor-pairs|약수의 쌍]]의 것이다. 그 항목의 (5)가 정한 $H(x)$를 이 강의에서도 같은 기호로 쓴다. 곧 $0 \le x$인 실수 $x$에서
$$
H(x) = \{(a, b) \in \mathbb{N} \times \mathbb{N} : ab \le x\}
$$
이고 이것은 유한집합이다. 복소수의 유한 합 $\sum_{k=m}^{n}$은 [[complex-finite-sum|복소수의 유한 합]], 유한집합 위의 합 $\sum_{(a, b) \in H(x)}$, $\sum_{d \in \operatorname{Div}(m)}$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이고 체 $\mathbb{C}$의 덧셈군에서 계산한다. $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

아래에서 $t$는 $H(x)$를 포함하는 $\mathbb{N} \times \mathbb{N}$의 부분집합 위에서 정의된 복소숫값 함수이고, $t$의 $(a, b)$에서의 값을 $t(a, b)$로 쓴다. 다음이 성립한다.

1. (세 가지로 묶기) $0 \le x$라 하자.
   - (i) 자연수 $a$, $b$에서 $(a, b) \in H(x)$인 것은 정확히 $a \le \lfloor x \rfloor$이고 $b \le \lfloor x/a \rfloor$일 때이고, 또 정확히 $b \le \lfloor x \rfloor$이고 $a \le \lfloor x/b \rfloor$일 때이다. $1 \le m \le \lfloor x \rfloor$인 정수 $m$에서 $\operatorname{Div}_2(m) \subseteq H(x)$이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     &\sum_{(a, b) \in H(x)} t(a, b) \\
     &\quad = \sum_{m=1}^{\lfloor x \rfloor} \sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b) \\
     &\quad = \sum_{a=1}^{\lfloor x \rfloor} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b) \\
     &\quad = \sum_{b=1}^{\lfloor x \rfloor} \sum_{a=1}^{\lfloor x/b \rfloor} t(a, b)
     \end{aligned}
     $$
     둘째 줄은 $1 \le m \le \lfloor x \rfloor$에서 정해진 항 $\sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b)$의 합이고, 셋째 줄은 $1 \le a \le \lfloor x \rfloor$에서 정해진 항 $\sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)$의 합이며, 넷째 줄도 같은 뜻이다. $x < 1$이면 네 수는 모두 $0$이다.
2. (쌍곡선 나누기) $1 \le x$이고 $K = \lfloor \sqrt{x} \rfloor$라 하자.
   - (i) $K$는 자연수이고 $K \le \sqrt{x} < K + 1$, $K \cdot K \le x$, $K \le \lfloor x \rfloor$이다.
   - (ii) $1 \le a \le K$인 정수 $a$에서 $\sqrt{x} \le x/a$이고 $K \le \lfloor x/a \rfloor$이다.
   - (iii) $(a, b) \in H(x)$이고 $K < a$이면 $b \le K$이다. 따라서 $(a, a) \in H(x)$이면 $a \le K$이다. 특히 자연수 $k$에서 $x = k \cdot k$이면 $K = k$이고, 쌍 $(k, k)$는 $a \le K$인 쌍이다.
   - (iv) 다음이 성립한다.
     $$
     \begin{aligned}
     &\sum_{(a, b) \in H(x)} t(a, b) \\
     &\quad = \sum_{a=1}^{K} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b) \\
     &\qquad + \sum_{b=1}^{K} \sum_{a=K+1}^{\lfloor x/b \rfloor} t(a, b)
     \end{aligned}
     $$
     둘째 줄은 $1 \le b \le K$에서 정해진 항 $\sum_{a=K+1}^{\lfloor x/b \rfloor} t(a, b)$의 합이고, (ii)에 의해 $K \le \lfloor x/b \rfloor$이므로 이 안쪽 합이 정해지며, $\lfloor x/b \rfloor = K$이면 빈 합 $0$이다. 첫째 줄의 오른쪽은 $a \le K$인 쌍의 합이고 둘째 줄은 $K < a$인 쌍의 합이다.
3. (약수 위의 합으로) $m$이 자연수이고 $t$가 $\operatorname{Div}_2(m)$을 포함하는 집합 위에서 정의되어 있으면
   $$
   \begin{aligned}
   &\sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b) \\
   &\quad = \sum_{d \in \operatorname{Div}(m)} t(d, m/d)
   \end{aligned}
   $$
   이다.
4. (로그의 합) $1 \le x$이면
   $$
   0 \le \sum_{d=1}^{\lfloor x \rfloor} \ln \frac{x}{d} \le x - 1
   $$
   이다. 가운데는 실수의 유한 합이고, $x = 1$이면 세 수가 모두 $0$이다.
:::

:::english
Real arithmetic and order, the integer order (Z1)–(Z3), the floor $\lfloor x \rfloor$, square roots, $\operatorname{Div}(m)$, $\operatorname{Div}_2(m)$ and the set $H(x) = \{(a, b) \in \mathbb{N} \times \mathbb{N} : ab \le x\}$ for real $x \ge 0$ (a finite set) are those of the corresponding entries. Complex finite sums $\sum_{k=m}^{n}$ and sums over finite sets, computed in the additive group of $\mathbb{C}$, are those of the corresponding entries; $\ln$ is the natural logarithm.

Below, $t$ is a complex-valued function on a subset of $\mathbb{N} \times \mathbb{N}$ containing $H(x)$. Then:

1. (Three groupings) Let $0 \le x$.
   - (i) For natural numbers $a$, $b$, $(a, b) \in H(x)$ exactly when $a \le \lfloor x \rfloor$ and $b \le \lfloor x/a \rfloor$, and exactly when $b \le \lfloor x \rfloor$ and $a \le \lfloor x/b \rfloor$. For integers $1 \le m \le \lfloor x \rfloor$, $\operatorname{Div}_2(m) \subseteq H(x)$.
   - (ii) The sum of $t$ over $H(x)$ equals $\sum_{m=1}^{\lfloor x \rfloor} \sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b)$, equals $\sum_{a=1}^{\lfloor x \rfloor} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)$, and equals $\sum_{b=1}^{\lfloor x \rfloor} \sum_{a=1}^{\lfloor x/b \rfloor} t(a, b)$. If $x < 1$, all four are $0$.
2. (Hyperbola splitting) Let $1 \le x$ and $K = \lfloor \sqrt{x} \rfloor$.
   - (i) $K$ is a natural number, $K \le \sqrt{x} < K + 1$, $K \cdot K \le x$ and $K \le \lfloor x \rfloor$.
   - (ii) For integers $1 \le a \le K$, $\sqrt{x} \le x/a$ and $K \le \lfloor x/a \rfloor$.
   - (iii) If $(a, b) \in H(x)$ and $K < a$, then $b \le K$. Hence if $(a, a) \in H(x)$ then $a \le K$. In particular, if $x = k \cdot k$ for a natural number $k$, then $K = k$ and the pair $(k, k)$ has $a \le K$.
   - (iv) The sum of $t$ over $H(x)$ equals $\sum_{a=1}^{K} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b) + \sum_{b=1}^{K} \sum_{a=K+1}^{\lfloor x/b \rfloor} t(a, b)$; by (ii) each inner sum in the second term is defined, and it is the empty sum $0$ when $\lfloor x/b \rfloor = K$. The first term is the sum over pairs with $a \le K$ and the second over pairs with $K < a$.
3. (As a sum over divisors) If $m$ is a natural number and $t$ is defined on a set containing $\operatorname{Div}_2(m)$, then $\sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b) = \sum_{d \in \operatorname{Div}(m)} t(d, m/d)$.
4. (A sum of logarithms) If $1 \le x$, then
   $$
   0 \le \sum_{d=1}^{\lfloor x \rfloor} \ln \frac{x}{d} \le x - 1,
   $$
   and all three numbers are $0$ when $x = 1$.
:::

## 직관

$H(x)$는 평면에서 쌍곡선 $ab = x$ 아래, 두 좌표가 모두 자연수인 점들입니다. (1)은 이 점들을 세 가지로 묶어 더할 수 있다는 것입니다. 곱이 같은 점끼리 묶으면 곱 $m$마다 $m$의 약수의 쌍이 한 묶음이 되고, 세로줄로 묶으면 $a$번째 줄에는 높이 $\lfloor x/a \rfloor$까지의 점이, 가로줄로 묶으면 $b$번째 줄에는 $\lfloor x/b \rfloor$까지의 점이 있습니다. 유한집합 위의 합은 묶는 방법에 따라 달라지지 않으므로 세 반복 합이 같습니다.

(2)는 대각선 $a = b$가 쌍곡선과 만나는 점 $(\sqrt{x}, \sqrt{x})$에서 점들을 둘로 나눕니다. 세로줄 번호가 $K = \lfloor \sqrt{x} \rfloor$ 이하인 점은 첫째 조각이고, 그보다 오른쪽의 점은 쌍곡선이 대각선 아래로 내려와 있어 높이가 $K$를 넘지 못하므로 가로줄 $K$개로 묶어 둘째 조각이 됩니다. 두 조각은 첫째 성분이 $K$ 이하인가로 나누었으므로 겹치지 않고, 대각선 위의 점은 늘 왼쪽 조각에 듭니다. $x = 9$이면 점 $(3, 3)$은 쌍곡선 위에 있고 첫째 조각에 들며, 둘째 조각의 셋째 가로줄은 비어 있습니다.

이렇게 나누면 각 조각의 바깥 합에는 항이 $K$개뿐이고, 안쪽 합은 길게 이어지는 합이라 다른 항목의 어림을 쓰기 좋습니다. (4)는 이 강의의 뒤 항목들이 안쪽 합을 어림한 뒤 바깥에서 더할 때 쓰는 부등식으로, $d$가 $1$부터 $\lfloor x \rfloor$까지 움직일 때 $\ln(x/d)$의 합이 $x$보다 작다는 것입니다.

## 증명

:::idea
(1)과 (2)는 하나의 사실, "유한집합 위의 합은 그 집합을 서로소인 조각으로 나누어 조각마다 더한 것의 합과 같다"를 $(a, b)$를 $ab$, $a$, $b$로 보내는 세 함수의 섬유에 쓴 것입니다. 섬유가 정수 구간과 전단사로 대응함을 바닥 함수의 특징으로 확인하고, 정수 구간 위의 합을 복소수의 유한 합으로 옮깁니다. (4)는 $\sum \ln(x/d) = N \ln x - \ln N!$에 계승의 로그의 아래 어림과 $\ln y \le y - 1$을 씁니다.
:::

:::hint
자연수 $a$에서 $ab \le x$인 것은 $b \le x/a$, 곧 $b \le \lfloor x/a \rfloor$와 같습니다. $(a, b)$를 $a$로 보내는 함수의 섬유는 $b$에 $(a, b)$를 대응시켜 $\{1, \dots, \lfloor x/a \rfloor\}$과 대응합니다.
:::

:::hint
(2)의 (iii): $K < a$이면 $\sqrt{x} < a$이므로 $b \le x/a < x/\sqrt{x} = \sqrt{x}$입니다.
:::

:::hint
(4): $N = \lfloor x \rfloor$이면 $\sum_{d=1}^{N} \ln(x/d) \le N \ln(x/N) + N - 1$이고, $\ln(x/N) \le x/N - 1$입니다.
:::

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로, 바닥 함수는 [[floor-function|바닥 함수]]의 번호를 "바닥의"로, 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 번호를 "집합 합의"로 인용한다. 정수 사이의 부등식은 순서의 (10)에 의해 정수로 읽으나 실수로 읽으나 같다.

**보조 사실 (가): 정수 구간 위의 합.** $p$, $n$이 $1 \le p$이고 $p - 1 \le n$인 정수이고 $I = \{k \in \mathbb{Z} : p \le k \le n\}$, $s : I \to \mathbb{C}$이면 $\sum_{k \in I} s(k) = \sum_{k=p}^{n} s(k)$이다. 오른쪽은 복소수의 유한 합이다. 실제로 집합 합의 (2)의 (i)에 의해 $I$는 원소를 $n - p + 1$개 갖는 유한집합이고, $j$에 $j + p - 1$을 대응시키는 함수 $h : \{1, \dots, n - p + 1\} \to I$는 전단사이다(역함수는 $k$를 $k - p + 1$로 보낸다). 집합 합의 (2)의 (iii)에 의해 왼쪽은 $\sum_{j=1}^{n-p+1} s(j + p - 1)$이고, [[complex-finite-sum|복소수의 유한 합]]의 (3)의 첨자 옮기기를 $r = p - 1$로 쓰면 이것은 $\sum_{k=p}^{n} s(k)$이다.

**보조 사실 (나): 정수 구간과 전단사인 집합.** $X$가 유한집합, $u : X \to \mathbb{C}$이고, $1 \le p$이고 $p - 1 \le n$인 정수 $p$, $n$과 전단사 $\beta : \{k \in \mathbb{Z} : p \le k \le n\} \to X$가 있으면 집합 합의 (3)과 (가)에 의해 $\sum_{y \in X} u(y) = \sum_{k=p}^{n} u(\beta(k))$이다.

**(1)의 (i).** $N = \lfloor x \rfloor$로 두자. $0 \le x$이므로 바닥의 (1)의 (i)을 정수 $0$에 쓰면 $0 \le N$이다. $a$, $b$를 자연수라 하자. $0 < a$이므로 순서의 (6)의 (iv)를 $c = a$에 쓰면 $ab \le x$인 것은 정확히 $b \le x/a$일 때이고($(x/a)\,a = x$이다), 바닥의 (1)의 (i)에 의해 이것은 정확히 $b \le \lfloor x/a \rfloor$일 때이다. 또 $ab \le x$이면 $1 \le b$와 (Z3)에 의해 $a = a \cdot 1 \le ab \le x$이므로 바닥의 (1)의 (i)에 의해 $a \le N$이다. 따라서 $(a, b) \in H(x)$인 것은 정확히 $a \le N$이고 $b \le \lfloor x/a \rfloor$일 때이다(거꾸로 $b \le \lfloor x/a \rfloor$이면 위의 동치로 $ab \le x$이다). $a$와 $b$의 자리를 바꾼 문장도 같은 논법으로 성립한다. $1 \le m \le N$이고 $(a, b) \in \operatorname{Div}_2(m)$이면 $ab = m \le N \le x$이므로(바닥의 (1)) $(a, b) \in H(x)$이다.

**(1)의 (ii).** $J = \{1, \dots, N\}$으로 두자. 집합 합의 (8)을 세 함수에 쓴다.

*첫째 등식.* (i)에 의해 $(a, b) \in H(x)$이면 $ab$는 $1 \le ab \le x$인 정수이므로 바닥의 (1)의 (i)에 의해 $ab \in J$이다. 그래서 $(a, b)$를 $ab$로 보내는 함수 $q_1 : H(x) \to J$가 있고, $m \in J$에서 그 섬유 $\{(a, b) \in H(x) : ab = m\}$은 (i)의 마지막 문장에 의해 $\operatorname{Div}_2(m)$이다. 집합 합의 (8)에 의해 $\sum_{H(x)} t = \sum_{m \in J} \sum_{(a, b) \in \operatorname{Div}_2(m)} t(a, b)$이고, (가)를 $p = 1$, $n = N$에 쓰면 둘째 줄을 얻는다.

*둘째 등식.* (i)에 의해 $(a, b)$를 $a$로 보내는 함수 $q_2 : H(x) \to J$가 있다. $a \in J$를 고정하고 $M_a = \lfloor x/a \rfloor$로 두자. $0 \le x/a$이므로(순서의 (6)의 (i), (4)의 (iii)) 바닥의 (1)의 (i)에 의해 $0 \le M_a$이다. (i)에 의해 자연수 $b$에서 $(a, b) \in H(x)$인 것은 정확히 $b \le M_a$일 때이므로, $b$에 $(a, b)$를 대응시키는 함수 $\{1, \dots, M_a\} \to \{(a', b) \in H(x) : a' = a\}$는 잘 정의된 전단사이다(단사는 둘째 성분의 비교, 전사는 위의 동치). (나)에 의해 이 섬유 위의 합은 $\sum_{b=1}^{M_a} t(a, b)$이고, 집합 합의 (8)과 (가)에 의해 셋째 줄을 얻는다.

*셋째 등식.* $(a, b)$를 $b$로 보내는 함수에 같은 논법을 쓴다((i)의 둘째 동치).

$x < 1$이면 바닥의 (1)의 (ii)를 정수 $1$에 쓰면 $N < 1$이므로 (Z1)에 의해 $N = 0$이고, 세 반복 합은 빈 합 $0$이다([[complex-finite-sum|복소수의 유한 합]]의 (2)). 따라서 왼쪽도 $0$이다.

**(2)의 (i).** 제곱근의 성질은 [[square-root-exists|제곱근의 존재]]의 번호를 "제곱근의"로 인용한다. $1 \le x$이므로 제곱근의 (2)에 의해 $1 = \sqrt{1 \cdot 1} \le \sqrt{x}$이고, 바닥의 (1)의 (i)에 의해 $1 \le K$이다. 바닥의 (1)에 의해 $K \le \sqrt{x} < K + 1$이다. $0 \le K \le \sqrt{x}$이므로 순서의 (11)의 (i)에 의해 $K \cdot K \le \sqrt{x}\,\sqrt{x} = x$이다(제곱근의 (1)). $1 \le K$이므로 (Z3)에 의해 $K \le K \cdot K \le x$이고, 바닥의 (1)의 (i)에 의해 $K \le \lfloor x \rfloor$이다.

**(2)의 (ii).** $1 \le a \le K \le \sqrt{x}$이므로 $0 < a \le \sqrt{x}$이다. 제곱근의 (1)에 의해 $0 < \sqrt{x}$이고 $x/\sqrt{x} = \sqrt{x}$이다. 순서의 (6)의 (ii)(또는 $a = \sqrt{x}$이면 같음)에 의해 $(\sqrt{x})^{-1} \le a^{-1}$이고, 양수 $x$를 곱하면(순서의 (4)의 (iii)) $\sqrt{x} \le x/a$이다. $K \le \sqrt{x} \le x/a$이므로 바닥의 (1)의 (i)에 의해 $K \le \lfloor x/a \rfloor$이다.

**(2)의 (iii).** $(a, b) \in H(x)$이고 $K < a$라 하자. 바닥의 (1)의 (ii)에 의해 $\sqrt{x} < a$이다. $0 < \sqrt{x} < a$이므로 순서의 (6)의 (ii)에 의해 $a^{-1} < (\sqrt{x})^{-1}$이고, 양수 $x$를 곱하면(순서의 (4)의 (i)) $x/a < x/\sqrt{x} = \sqrt{x}$이다. (1)의 (i)의 논법에서 $ab \le x$는 $b \le x/a$와 같으므로 $b < \sqrt{x}$이고(순서의 (1)의 (v)), 바닥의 (1)의 (i)에 의해 $b \le K$이다.

$(a, a) \in H(x)$이고 $K < a$라면 방금 보인 것에 의해 $a \le K$가 되어 $K < a$와 어긋난다(순서의 (1)의 (i)). 따라서 $a \le K$이다(순서의 (1)의 (iii)).

$x = k \cdot k$이면 제곱근의 (2)에 의해 $\sqrt{x} = \sqrt{k \cdot k} = k$이고, $k$가 정수이므로 바닥의 (3)에 의해 $K = k$이다. $(k, k) \in H(x)$이고 $k \le K$이다.

**(2)의 (iv).** $E = \{(a, b) \in H(x) : a \le K\}$로 두자. 집합 합의 (7)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in H(x)} t(a, b) \\
&\quad = \sum_{(a, b) \in E} t(a, b) \\
&\qquad + \sum_{(a, b) \in H(x) - E} t(a, b)
\end{aligned}
$$
이다.

*첫째 조각.* $(a, b)$를 $a$로 보내는 함수는 $E$에서 $\{1, \dots, K\}$로의 함수이다. $1 \le a \le K$이면 (1)의 (ii)의 둘째 등식의 증명에서처럼 섬유 $\{(a', b) \in E : a' = a\}$는 $b$에 $(a, b)$를 대응시켜 $\{1, \dots, \lfloor x/a \rfloor\}$과 전단사로 대응한다($a \le K$는 그 섬유의 모든 원소에서 성립한다). 집합 합의 (8), (나), (가)에 의해 첫째 조각의 합은 $\sum_{a=1}^{K} \sum_{b=1}^{\lfloor x/a \rfloor} t(a, b)$이다.

*둘째 조각.* $H(x) - E = \{(a, b) \in H(x) : K < a\}$이다(순서의 (1)의 (iii)). (iii)에 의해 이 집합의 원소 $(a, b)$에서 $b \in \{1, \dots, K\}$이므로 $(a, b)$를 $b$로 보내는 함수는 $H(x) - E$에서 $\{1, \dots, K\}$로의 함수이다. $1 \le b \le K$를 고정하자. (ii)에 의해 $K \le \lfloor x/b \rfloor$이다. 자연수 $a$에서 $(a, b) \in H(x) - E$인 것은, (1)의 (i)에 의해 정확히 $a \le \lfloor x/b \rfloor$이고 $K < a$일 때이고, (Z1)에 의해 $K < a$는 $K + 1 \le a$와 같다(거꾸로 $K + 1 \le a$이면 $K < a$이다). 따라서 $a$에 $(a, b)$를 대응시키는 함수 $\{k \in \mathbb{Z} : K + 1 \le k \le \lfloor x/b \rfloor\} \to \{(a, b') \in H(x) - E : b' = b\}$는 전단사이고, $K + 1 \le \lfloor x/b \rfloor + 1$이다. 집합 합의 (8)과 (나), (가)에 의해 둘째 조각의 합은 $\sum_{b=1}^{K} \sum_{a=K+1}^{\lfloor x/b \rfloor} t(a, b)$이다. $\lfloor x/b \rfloor = K$이면 안쪽은 빈 합이다([[complex-finite-sum|복소수의 유한 합]]의 (2)).

**(3)** [[divisor-pairs|약수의 쌍]]의 (2)의 (ii)에 의해 $d$에 $(d, m/d)$를 대응시키는 함수는 $\operatorname{Div}(m)$에서 $\operatorname{Div}_2(m)$으로의 전단사이므로, 집합 합의 (3)에 의해 두 합이 같다.

**(4)** $N = \lfloor x \rfloor$로 두자. (2)의 (i)에 의해 $1 \le N$이다. $1 \le d \le N$인 정수 $d$에서 $d \le N \le x$이므로 $1 \le x/d$이고(순서의 (6)의 (iv)), [[natural-logarithm|자연로그]]의 (1), (3)에 의해 $0 \le \ln(x/d)$이다. [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)에 의해 합은 $0$ 이상이다.

[[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $\ln(x/d) = \ln x - \ln d$이므로, 유한 합의 선형성과 부등식의 (1), (2)와 [[bounds-for-log-factorial|계승의 로그의 어림]]의 (1)에 의해
$$
\sum_{d=1}^{N} \ln \frac{x}{d} = N \ln x - \ln N!
$$
이다. 계승의 로그의 어림의 (2)에 의해 $\ln N! \ge N \ln N - N + 1$이므로, 로그의 성질의 (2)를 다시 쓰면
$$
\begin{aligned}
\sum_{d=1}^{N} \ln \frac{x}{d} &\le N(\ln x - \ln N) + N - 1 \\
&= N \ln \frac{x}{N} + N - 1
\end{aligned}
$$
이다. 자연로그의 (6)에 의해 $\ln(x/N) \le x/N - 1$이고, $0 < N$을 곱하면(순서의 (4)의 (iii)) $N \ln(x/N) \le x - N$이다. 따라서 합은 $x - N + N - 1 = x - 1$ 이하이다.

$x = 1$이면 $N = 1$이고 합은 $\ln 1 = 0$, 오른쪽도 $0$이다.
:::

## 예시와 반례

:::example[x = 9 의 격자점]
$t$가 늘 $1$이면 (1)의 셋째 줄은 $H(9)$의 원소의 개수를 세로줄마다 셉니다.
$$
\begin{aligned}
&\sum_{a=1}^{9} \Bigl\lfloor \frac{9}{a} \Bigr\rfloor \\
&\quad = 9 + 4 + 3 + 2 \\
&\qquad + 1 + 1 + 1 + 1 + 1 \\
&\quad = 23
\end{aligned}
$$
(2)에서는 $K = 3$이고, 첫째 조각은 $9 + 4 + 3 = 16$개, 둘째 조각은 $b = 1, 2, 3$에서 $(9 - 3) + (4 - 3) + (3 - 3) = 7$개로 합이 $23$입니다. 점 $(3, 3)$은 첫째 조각의 셋째 세로줄에 들고, 둘째 조각의 셋째 가로줄은 $\lfloor 9/3 \rfloor = 3 = K$이라 빈 합입니다.
:::

:::example[제곱수 바로 아래의 x]
$x = 8.99$이면 $\sqrt{x} \approx 2.998$이므로 $K = 2$이고 $H(8.99) = H(8)$입니다. 첫째 조각은 $\lfloor 8.99 \rfloor + \lfloor 8.99/2 \rfloor = 8 + 4 = 12$개, 둘째 조각은 $b = 1, 2$에서 $(8 - 2) + (4 - 2) = 8$개이고, 합 $20$은 $\sum_{a=1}^{8} \lfloor 8/a \rfloor = 8 + 4 + 2 + 2 + 1 + 1 + 1 + 1$과 같습니다. 이때는 대각선 위의 점 $(1, 1)$, $(2, 2)$가 모두 첫째 조각에 있고 $(3, 3)$은 $H(8.99)$에 없습니다.
:::

:::example[두 조각을 모두 1 부터 세면]
(2)의 둘째 조각의 안쪽 합을 $a = K + 1$이 아니라 $a = 1$부터 시작하면, $a \le K$이고 $b \le K$인 쌍이 두 조각에 모두 들어 두 번 더해집니다. $x = 9$, $t = 1$이면 첫째 조각 $16$에 $\sum_{b=1}^{3} \lfloor 9/b \rfloor = 16$을 더해 $32$가 되고, 이것은 $23$보다 $K \cdot K = 9$만큼 큽니다. 겹친 것은 정사각형 $\{1, 2, 3\} \times \{1, 2, 3\}$의 점 $9$개입니다.
:::

:::example[(4)의 등호와 여유]
$x = 1$이면 $\sum_{d=1}^{1} \ln(1/d) = 0 = x - 1$로 (4)의 두 부등식이 모두 등호입니다. $x = 10$이면 합은 $10 \ln 10 - \ln 10! \approx 23.0259 - 15.1044 = 7.9215$로, 한계 $9$보다 조금 작습니다.
:::

## 역사와 맥락

OI Wiki 는 쌍곡선 아래의 격자점 위의 합을 쌍곡선 위의 한 점의 왼쪽 부분과 아래쪽 부분의 합에서 겹친 직사각형 부분을 빼어 계산하는 방법을 "Dirichlet 双曲线法"(디리클레 쌍곡선법)이라는 이름으로 적고, 나누는 점을 $(\sqrt{n}, \sqrt{n})$으로 잡을 때 계산 시간이 가장 짧다고 적습니다. Metamath 의 set.mm 은 디리클레 정리의 형식 증명에서 이런 이중합의 순서 바꾸기를 따로 정리로 둡니다.

## 확인 질문

:::check[$x = 4$이면 (2)의 두 조각에 각각 몇 개의 쌍이 있습니까?]
$K = 2$입니다. 첫째 조각은 $a = 1$에서 $b \le 4$, $a = 2$에서 $b \le 2$이므로 $6$개입니다. 둘째 조각은 $b = 1$에서 $a = 3, 4$의 $2$개이고, $b = 2$에서는 $\lfloor 4/2 \rfloor = 2 = K$라 비어 있습니다. 합 $8$은 $\sum_{a=1}^{4} \lfloor 4/a \rfloor = 4 + 2 + 1 + 1$과 같습니다.
:::

:::check[$x = 4$에서 쌍 $(2, 2)$는 어느 조각에 듭니까?]
첫째 성분 $2$가 $K = 2$ 이하이므로 첫째 조각입니다. (2)의 (iii)에 의해 두 성분이 같은 쌍은 늘 첫째 조각에 들고, $x = 4 = 2 \cdot 2$인 이 경우가 그 문장의 "특히"에 해당합니다.
:::
