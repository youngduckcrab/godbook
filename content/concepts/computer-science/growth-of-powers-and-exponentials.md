---
title: 거듭제곱, 지수, 계승의 크기
title_en: Growth of Powers, Exponentials and Factorials
aliases: [함수의 크기 순서, 다항식과 지수함수의 비교, 로그와 거듭제곱의 비교, 계승의 정수 로그, growth rates, polynomial versus exponential growth]
kind: theorem
field: computer-science
msc: ["68W40", "26A12"]
level: undergrad
summary: 정수 로그, 거듭제곱, 밑이 1 보다 큰 지수함수, 계승, n 의 n 제곱이 이 차례로 크다는 것을 큰 O 로 적고 상수를 밝혀 증명한다. 계승의 정수 로그가 n 과 n 의 정수 로그의 곱과 같은 크기라는 것도 보인다.
requires: [asymptotic-notation, integer-logarithm, prime-number, mathematical-induction, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, bernoulli-inequality, floor-function, finite-sum-of-reals, factorial]
proof: full
sources:
  - ref: morin-open-data-structures
    loc: "Asymptotic Notation, latex/intro.tex:554–561; Factorials, latex/intro.tex:473–503; A Lower-Bound for Comparison-Based Sorting, latex/sorting.tex:375–392, 연습문제 latex/sorting.tex:766–768"
    checked: original
    note: "출처는 상수 a, b, c > 0 에 대해 O(a) ⊂ O(log n) ⊂ O(n^b) ⊂ O(c^n) 이라고 증명 없이 적는다. 마지막 포함 관계에는 c > 1 이 필요하다. 반례 '밑이 1 인 지수함수'가 그 까닭을 보인다. 출처는 계승을 스털링 공식으로 어림하고, 이 항목의 (5)는 정수의 부등식으로 어림한다. 출처는 정렬의 하한을 말하면서 log(n!) = n log n − O(n) 이라고 적고 그 증명을 연습문제로 둔다. 이것이 (5)를 실수 로그로 적은 것이다. 증명은 이 사이트가 적은 것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Big \"Oh\" and Little \"Oh\" Notations, source/s_basics_big-oh.ptx:6–16; 귀납법 장의 연습문제, source/s_induction_exercises.ptx:133–137, 219–226"
    checked: original
    note: "출처는 견줄 기준이 되는 함수로 log n, n, n², 2ⁿ, n! 등을 늘어놓고, 모든 c > 1 에서 n^100 = o(cⁿ) 이라고 적는다. 연습문제는 n ≥ 4 에서 2ⁿ < n! 임을 묻는다. 이 항목의 (4)는 2ⁿ ≤ 2·n! 과 n·2ⁿ ≤ 4·n! 을 쓴다. 같은 장의 다른 연습문제는 연산 하나가 남은 가능성을 많아야 절반으로 줄인다는 것에서 2^t ≥ n! 을 얻어 정렬의 하한을 묻는다. 직관에서 (5)의 쓸모로 드는 이야기와 같은 발상이다."
  - ref: barak-introduction-tcs
    loc: "Some rules of thumb for Big-O notation, lec_00_1_math_background.md:617–629"
    checked: original
    note: "출처는 양의 상수 a, b 에 대해 n^a = O(n^b) 인 것은 정확히 a ≤ b 일 때라는 것((1)), n^a = o(2^{n^ε}) 이라는 것(ε = 1 이면 (2)의 c = 2 인 경우), 로그의 거듭제곱이 n 의 양의 거듭제곱보다 늘 작다는 것((3))을 증명 없이 적는다."
  - ref: erickson-algorithms
    loc: "1장 연습문제 24 의 (b), p.57"
    checked: original
    note: "n! 을 이진법으로 적을 때의 비트 수를 Θ 로 구하게 하고, 실마리로 (n/2)^{n/2} < n! < n^n 을 준다. 그 비트 수는 L(n!) + 1 이므로 (5)와 같은 물음이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$O$와 $\Theta$는 [[asymptotic-notation|큰 O, Ω, Θ]]의 것이고, $L(n)$은 밑이 $2$인 [[integer-logarithm|정수 로그]]이다. 계승은 [[factorial|계승]], 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. $d$, $e$, $k$는 $0$ 이상인 정수이고 $c$는 $c > 1$인 실수이다. 함수는 모두 자연수 $n$에서 정의된 것으로 본다.

1. (거듭제곱끼리) $n^d \in O(n^e)$인 것은 정확히 $d \le e$일 때이다.
2. (거듭제곱과 지수) 실수 $K > 0$이 있어 모든 자연수 $n$에서 $n^{d+1} \le K c^n$이다. 따라서 $n^d \in O(c^n)$이고 $c^n \notin O(n^d)$이다.
3. (정수 로그와 $n$) $L(n)^k \in O(n)$이고 $n \notin O(L(n)^k)$이다.
4. (지수와 계승) $2^n \in O(n!)$이고 $n! \in O(n^n)$이다. $n! \notin O(2^n)$이고 $n^n \notin O(n!)$이다.
5. (계승의 정수 로그) 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &(n + 1)L(n) - 2^{L(n)+1} + 2 \\
   &\quad \le L(n!) < n(L(n) + 1)
   \end{aligned}
   $$
   이다. 따라서 $L(n!) \ge n L(n) - 2n$이고, $L(n!) \in \Theta(n L(n))$이다.
6. (한 줄로) 다음 함수들은 차례로 바로 다음 것의 $O$에 속하고, 바로 앞의 것의 $O$에는 속하지 않는다.
   $$
   \begin{gathered}
   1,\ L(n),\ n,\ n L(n), \\
   n^2,\ 2^n,\ n!,\ n^n
   \end{gathered}
   $$
:::

:::english
$O$ and $\Theta$ are those of the entry on asymptotic notation, and $L(n)$ is the integer logarithm to the base $2$. Factorials and powers are those of the entries on the factorial and on powers of a real number. Let $d$, $e$, $k$ be integers $\ge 0$ and $c$ a real number with $c > 1$. All functions are regarded as defined at the natural numbers $n$.

1. (Powers) We have $n^d \in O(n^e)$ exactly when $d \le e$.
2. (Powers and exponentials) There is a real number $K > 0$ with $n^{d+1} \le K c^n$ for all natural numbers $n$. Hence $n^d \in O(c^n)$ and $c^n \notin O(n^d)$.
3. (The integer logarithm and $n$) We have $L(n)^k \in O(n)$ and $n \notin O(L(n)^k)$.
4. (Exponentials and factorials) We have $2^n \in O(n!)$ and $n! \in O(n^n)$, while $n! \notin O(2^n)$ and $n^n \notin O(n!)$.
5. (Integer logarithm of a factorial) For all natural numbers $n$
   $$
   \begin{aligned}
   &(n + 1)L(n) - 2^{L(n)+1} + 2 \\
   &\quad \le L(n!) < n(L(n) + 1).
   \end{aligned}
   $$
   Hence $L(n!) \ge n L(n) - 2n$, and $L(n!) \in \Theta(n L(n))$.
6. (In one line) Each of the following functions belongs to $O$ of the next one and does not belong to $O$ of the one just before it.
   $$
   \begin{gathered}
   1,\ L(n),\ n,\ n L(n), \\
   n^2,\ 2^n,\ n!,\ n^n
   \end{gathered}
   $$
:::

## 직관

먼저 수를 몇 개 보겠습니다.

| $n$ | $nL(n)$ | $n^2$ | $2^n$ |
|---|---|---|---|
| $5$ | $10$ | $25$ | $32$ |
| $10$ | $30$ | $100$ | $1024$ |
| $20$ | $80$ | $400$ | $1048576$ |
| $30$ | $120$ | $900$ | $1073741824$ |

$n$이 $10$에서 $20$으로 두 배가 되는 동안 $n^2$은 네 배가 되지만 $2^n$은 천 배 넘게 커집니다. $n$을 $1$ 늘릴 때 거듭제곱 $n^d$은 $\left(1 + \tfrac{1}{n}\right)^d$배가 되고, 이 수는 $n$이 커지면 $1$에 가까워집니다. 지수함수 $c^n$은 언제나 $c$배가 됩니다. 이자가 붙는 돈과 같습니다. 이율이 아무리 낮아도, 해마다 일정한 비율로 불어나는 돈은 다항식으로 불어나는 돈을 언젠가 앞지릅니다.

"언젠가"가 아주 멀 수 있다는 것도 기억해야 합니다. $1.1^n$은 $n = 2$부터 $n = 95$까지 $n^2$보다 작습니다. 큰 $O$의 비교는 충분히 큰 $n$에서의 이야기입니다.

(3)은 (2)를 뒤집어 읽은 것입니다. $r = L(n)$으로 두면 $n$은 $2^r$ 이상이므로, $r^k$과 $n$을 견주는 일은 $r^k$과 $2^r$을 견주는 일이 됩니다.

(5)는 정렬 문제에서 쓰입니다. $n$개를 늘어놓는 방법은 $n!$가지이고, "예"나 "아니요"로 답하는 질문은 어느 것이든, 두 답 가운데 하나에서는 남은 가능성이 절반 이상 남습니다. 그래서 $L(n!)$은 질문이 몇 번 필요한지를 재는 수가 됩니다.

:::figure{name="growth-of-powers-and-exponentials" alt="가로는 1부터 20까지의 n, 세로는 한 눈금마다 열 배가 되는 축이다. 아래에서부터 L(n), n, nL(n), n의 제곱이 완만하게 놓이고 2의 n제곱, n 계승, n의 n제곱이 차례로 가파르다. 점선으로 그린 10 곱하기 n의 제곱은 2의 n제곱보다 위에서 시작하지만 n = 10부터는 아래에 있다."}
(6)의 함수들입니다(늘 $1$인 함수는 맨 아래의 가로선입니다). 세로축은 한 눈금마다 열 배가 되므로, $n^2$에 상수 $C$를 곱하는 일은 곡선을 위로 옮기는 일입니다. 주황의 $2^n$과 파랑 점선의 $Cn^2$을 견주어 보십시오. $C$를 $100$까지 키워도 $2^n$이 앞지르는 곳이 조금 늦어질 뿐입니다. 함수는 자연수에서만 정의되고, 점을 이은 선은 보기 쉽게 그은 것입니다.
:::

## 증명

:::idea
(2)가 중심이다. $c^n$을 $(d + 1)$개의 같은 덩어리로 나누고, 덩어리마다 베르누이 부등식을 쓰면 $n$의 일차식이 $(d + 1)$번 곱해진다. 지수를 하나 크게 잡은 부등식 $n^{d+1} \le K c^n$ 하나에서 "속한다"와 "거꾸로는 속하지 않는다"가 모두 나온다.
:::

:::hint
$q = \lfloor n/(d+1) \rfloor$이면 $c^n \ge (c^q)^{d+1}$이다. $c^q$을 $q$의 일차식으로 아래에서 눌러 보라.
:::

:::hint
$c^n \le C n^d$이 큰 $n$에서 성립한다고 하고 $n^{d+1} \le K c^n$과 합치면 $n$에 대해 무엇을 얻는가?
:::

:::hint
(5)의 아래쪽은 $k \ge 2^{L(k)}$를 $k = 1, \dots, n$에서 모두 곱한다.
:::

:::proof
아래에서 $n$은 자연수이다. $f \in O(g)$가 아니라는 것은, 어떤 $C > 0$과 $n_0$에 대해서도 $n \ge n_0$인 모든 $n$에서 $f(n) \le C g(n)$일 수는 없다는 것이다. "큰 $n$에서"는 그런 $n_0$이 있다는 말이다.

**(1)** $d \le e$이면 $n^e = n^d\,n^{e-d} \ge n^d$이므로 $n^d \in O(n^e)$이다. $d > e$라 하고 큰 $n$에서 $n^d \le C n^e$이라 하자. $n^d = n^e\,n^{d-e} \ge n^e\,n$이므로 $n^e > 0$으로 나누어 $n \le C$를 얻는다. [[archimedean-property|아르키메데스 성질]]에 의해 $C$보다 큰 자연수가 얼마든지 큰 곳에도 있으므로($C$와 $n_0$보다 큰 자연수를 잡는다) 이것은 큰 $n$에서 모두 성립할 수 없다.

**(2)** $h = c - 1 > 0$이라 하고 $\eta$를 $1$과 $h$ 가운데 작은 것이라 하자. $0 < \eta \le 1$이다. $q = \lfloor n/(d + 1) \rfloor$이면 $q \ge 0$은 정수이고 [[floor-function|바닥 함수]]의 (1)에 의해 $(d + 1)q \le n < (d + 1)(q + 1)$이다. $q \ge 1$이면 [[bernoulli-inequality|베르누이 부등식]]에 의해, $q = 0$이면 양변이 $1$이므로 $c^q \ge 1 + qh$이다. 따라서
$$
\begin{aligned}
c^q &\ge 1 + qh \ge \eta + q\eta \\
&= \eta(q + 1) > \frac{\eta n}{d + 1}
\end{aligned}
$$
이다. $c > 1$이므로 지수가 커질 때 $c$의 거듭제곱은 작아지지 않고, 실수의 거듭제곱의 (2), (6)에 의해
$$
\begin{aligned}
c^n &\ge c^{(d+1)q} = (c^q)^{d+1} \\
&\ge \left(\frac{\eta}{d + 1}\right)^{d+1} n^{d+1}
\end{aligned}
$$
이다. $K = \left(\dfrac{d + 1}{\eta}\right)^{d+1}$로 두면 $n^{d+1} \le K c^n$이다.

$n^d \le n^{d+1} \le K c^n$이므로 $n^d \in O(c^n)$이다. 큰 $n$에서 $c^n \le C n^d$이라면 $n^{d+1} \le KC n^d$이고, $n^d > 0$으로 나누어 큰 $n$에서 $n \le KC$가 된다. (1)에서처럼 이것은 성립할 수 없다.

**(3)** $c = 2$, $d = k$로 (2)를 써서 $K$를 얻는다. $n \ge 2$라 하고 $r = L(n) \ge 1$이라 하자. $r$이 자연수이므로 $r^{k+1} \le K \cdot 2^r \le Kn$이다. 곧
$$
L(n)^{k+1} \le K n \qquad (n \ge 2)
$$
이다. $r \ge 1$이므로 $r^k \le r^{k+1}$이고 $L(n)^k \le Kn$이다. 따라서 $L(n)^k \in O(n)$이다. 이제 큰 $n$에서 $n \le C L(n)^k$이라 하자. 큰 $n$에서 $L(n)^{k+1} \le KC L(n)^k$이고, $L(n)^k > 0$으로 나누면 큰 $n$에서 $L(n) \le KC$이다. 그런데 정수 로그의 (1)에 의해 $L(2^j) = j$이고 $2^j > j$이므로, $j$를 $KC$와 시작 번호보다 크게 잡으면 어긋난다.

**(4)** 계승의 (1)에 의해 $1! = 1$, $(n + 1)! = n!\,(n + 1)$이다. 세 부등식을 [[mathematical-induction|수학적 귀납법]]으로 보인다.

- (ㄱ) $2^n \le 2 \cdot n!$이다. $n = 1$이면 $2 \le 2$이다. $n$에서 참이면 $n + 1 \ge 2$이므로 $2^{n+1} \le 2 \cdot n! \cdot 2 \le 2 \cdot (n + 1)!$이다.
- (ㄴ) $n! \le n^{n-1}$이다. $n = 1$이면 $1 \le 1$이다. $n$에서 참이면 $(n + 1)! \le n^{n-1}(n + 1) \le (n + 1)^{n-1}(n + 1) = (n + 1)^n$이다.
- (ㄷ) $n \ge 2$이면 $n \cdot 2^n \le 4 \cdot n!$이다. $n = 2$이면 $8 \le 8$이다. $n \ge 2$에서 참이면 $(n + 1) 2^{n+1} = 2(n + 1) 2^n \le n(n + 1) 2^n \le 4 (n + 1)!$이다.

(ㄱ)에서 $2^n \in O(n!)$이다. (ㄴ)에서 $n! \le n^{n-1} \le n^n$이므로 $n! \in O(n^n)$이다. 큰 $n$에서 $n! \le C \cdot 2^n$이면 (ㄷ)에 의해 $n \cdot 2^n \le 4C \cdot 2^n$, 곧 $n \le 4C$가 큰 $n$에서 성립하게 되어 어긋난다. 큰 $n$에서 $n^n \le C \cdot n!$이면 (ㄴ)에 의해 $n^n \le C n^{n-1}$, 곧 $n \le C$가 되어 역시 어긋난다.

**(5)** $2^{s(n)} \le n!$임을 보인다. 여기서 $s(n) = \sum_{k=1}^{n} L(k)$이다. $n = 1$이면 $s(1) = 0$이고 $1 \le 1$이다. $n$에서 참이면 $2^{L(n+1)} \le n + 1$이므로 $2^{s(n+1)} = 2^{s(n)}\,2^{L(n+1)} \le n!\,(n + 1) = (n + 1)!$이다. 정수 로그의 (1)에 의해 $s(n) \le L(n!)$이고, 그 (6)에 의해 $s(n)$은 진술의 왼쪽 식이다.

위쪽은 $n < 2^{L(n)+1}$에서 나온다. 양변을 $n$제곱하면 $n! \le n^n < 2^{n(L(n)+1)}$이므로, 정수 로그의 (1)에 의해 $n(L(n) + 1) \le L(n!)$일 수 없다.

$2^{L(n)} \le n$이므로 왼쪽 식은 $nL(n) - 2n$ 이상이다. $n \ge 16$이면 $L(n) \ge 4$이어서 $2n \le \tfrac{1}{2} nL(n)$이므로 $L(n!) \ge \tfrac{1}{2} nL(n)$이다. 또 $n \ge 2$이면 $L(n) \ge 1$이므로 $L(n!) \le 2nL(n)$이다. 큰 O, Ω, Θ의 (7)에 의해 $L(n!) \in \Theta(nL(n))$이다.

**(6)** $1$과 $L(n)$: $n \ge 2$에서 $1 \le L(n)$이고, $j$에서 $L(2^j) = j$이므로 $L(n)$은 상수를 넘는 값을 얼마든지 큰 $n$에서 갖는다. $L(n)$과 $n$: (3)의 $k = 1$이다. $n$과 $nL(n)$: 바로 앞의 부등식 $1 \le L(n)$에 $n$을 곱한다. 거꾸로 큰 $n$에서 $nL(n) \le Cn$이면 $L(n) \le C$가 되어 어긋난다. $nL(n)$과 $n^2$: (3)에 의해 $L(n) \le Cn$인 부등식에 $n$을 곱한다. 거꾸로 큰 $n$에서 $n^2 \le CnL(n)$이면 $n \le CL(n)$이 되어 (3)과 어긋난다. $n^2$과 $2^n$: (2)이다. 나머지 둘은 (4)이다.
:::

## 예시와 반례

:::example[$c = 2$, $d = 2$일 때의 상수]
(2)의 증명에서 $h = 1$, $\eta = 1$이므로 $K = 3^3 = 27$이고, 모든 자연수 $n$에서 $n^3 \le 27 \cdot 2^n$입니다. $n = 3$이면 $27 \le 216$, $n = 10$이면 $1000 \le 27648$입니다. 여유가 많은 상수이지만, 모든 $n$에서 성립하는 부등식을 한 번에 줍니다. 이 부등식에서 $\dfrac{n^2}{2^n} \le \dfrac{27}{n}$이므로 두 함수의 비는 $0$으로 다가갑니다.
:::

:::example[$100\,nL(n)$과 $n^2$이 뒤바뀌는 곳]
(6)에 의해 $nL(n)$의 계수가 $100$이어도 결국은 $n^2$이 더 커집니다. 언제부터인지 보겠습니다. $n^2 > 100\,nL(n)$은 $n > 100\,L(n)$과 같습니다. $512 \le n < 1024$이면 $L(n) = 9$이므로 $n > 900$일 때 성립합니다. $n = 900$에서는 두 수가 모두 $810000$으로 같습니다. $n \ge 1024$이면 $L(n) = r \ge 10$이고 $n \ge 2^r \ge 1024 > 1000$인데, $r$이 $1$ 늘 때 $2^r$은 두 배가 되고 $100r$은 $100$만 늘므로 $n > 100\,L(n)$이 계속 성립합니다. 그래서 $n > 900$이면 늘 $n^2$이 큽니다.
:::

:::counterexample[밑이 1 인 지수함수]
$c = 1$이면 $c^n$은 늘 $1$입니다. (1)에서 $e = 0$으로 두면 $n \notin O(1)$이므로 $n^1 \in O(1^n)$은 거짓입니다. $0 < c < 1$이면 $c^n \le 1$이므로 더욱 그렇습니다. (2)에서 $c > 1$이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[정수 로그의 크기가 같아도 크기가 다른 두 함수]
(5)에 의해 $L(n!) \in \Theta(nL(n))$입니다. $n^n$도 $2^{nL(n)} \le n^n < 2^{n(L(n)+1)}$이므로 $L(n^n) \in \Theta(nL(n))$입니다. 그러나 (4)에 의해 $n^n \notin O(n!)$입니다. 정수 로그를 취하면 두 함수의 차이가 가려질 수 있으므로, 정수 로그의 비교에서 원래 함수의 비교를 끌어낼 수 없습니다.
:::

## 확인 질문

:::check[$L(n)^{100}$과 $n$ 가운데 어느 것이 큽니까?]
큰 $n$에서는 (3)에 의해 $n$입니다. (3)을 $k = 101$에 쓰면 $L(n)^{101} \le Cn$이므로 $L(n)^{100} \le \dfrac{C}{L(n)}\,n$이고, $L(n) > C$이면 $L(n)^{100} < n$입니다. 그러나 작은 $n$에서는 다릅니다. $n = 2^{10}$이면 $L(n)^{100} = 10^{100}$이어서 $n = 1024$보다 훨씬 큽니다.
:::

:::check[$n L(n)^2 \in O(n^2)$임을 (3)에서 끌어내 보세요.]
(3)에서 $k = 2$로 두면 $L(n)^2 \in O(n)$입니다. $n \in O(n)$이므로 큰 O, Ω, Θ의 (2)에 의해 두 함수의 곱 $n L(n)^2$은 $O(n \cdot n) = O(n^2)$에 속합니다.
:::
