---
title: 실수 지수로 쓴 마스터 정리
title_en: The Master Theorem with a Real Exponent
aliases: [마스터 정리의 지수 log_b a, 실수 지수의 크기 비교, 로그로 쓴 마스터 정리, critical exponent]
kind: theorem
field: computer-science
msc: ["68W40", "39B12"]
level: undergrad
summary: 마스터 정리의 세 경우를 d 와 밑이 b 인 a 의 로그를 견주는 꼴로 옮겨, 다른 책에 나오는 n 의 log_b a 제곱 꼴의 답을 얻는다. 실수 지수가 다른 두 거듭제곱은 크기가 다르다는 것도 증명한다.
requires: [master-theorem, integer-logarithm-and-real-logarithm, asymptotic-notation, integer-logarithm, archimedean-property, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, laws-of-logarithm, real-power]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "1.7절 Recursion Trees, p.32–33; 1.9절 Fast Multiplication, p.41; 9.7절 Funny Matrix Multiplication, p.317"
    checked: original
    note: "출처는 나무의 잎의 수를 r^L = r^{log_c n} = n^{log_c r} 로 적고 셋째 경우의 답을 O(n^{log_c r}) 로 쓴다(출처의 r, c 가 이 항목의 a, b 이다). 세 경우를 d 와 log_b a 의 비교로 적은 (1)과 (3)은 이 사이트가 적은 것이다. 예시 '지수 $\\log_2 3$을 분수로 가두기'의 지수는 p.41 에서 1.58496 으로, 확인 질문의 log₂ 7 은 p.317 에서 2.807355 로 어림한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$a$, $b$, $d$, $f$, $T$는 [[master-theorem|마스터 정리]]의 것이고 $f \in \Theta(n^d)$이다. $\log_b$는 [[integer-logarithm-and-real-logarithm|정수 로그와 실수 로그]], 자연수 $n$의 실수 거듭제곱 $n^x$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. $\alpha = \log_b a$로 둔다. $a \ge 1$이므로 $\alpha \ge 0$이고 $b^\alpha = a$이다.

1. (경우의 구별) $a < b^d$인 것은 정확히 $\alpha < d$일 때이고, $a = b^d$인 것은 정확히 $\alpha = d$일 때이며, $a > b^d$인 것은 정확히 $\alpha > d$일 때이다.
2. (세 경우)
   - (i) $\alpha < d$이면 $T \in \Theta(n^d)$이다.
   - (ii) $\alpha = d$이면 $T \in \Theta(n^d \ln n)$이다.
   - (iii) $\alpha > d$이면 $T \in \Theta(n^{\alpha})$이다.
3. (실수 지수의 크기) $x$, $y$가 실수이고 $x < y$이면 $n^x \in O(n^y)$이고 $n^y \notin O(n^x)$이다. 따라서 (2)의 (iii)에서는 $n^d \in O(T)$이고 $T \notin O(n^d)$이다.
:::

:::english
Let $a$, $b$, $d$, $f$, $T$ be as in the master theorem, with $f \in \Theta(n^d)$. Here $\log_b$ is that of the entry on the integer and the real logarithm, and the real power $n^x$ of a natural number $n$ is that of the entry on real powers of positive numbers. Put $\alpha = \log_b a$. Since $a \ge 1$, we have $\alpha \ge 0$, and $b^\alpha = a$.

1. (Distinguishing the cases) We have $a < b^d$ exactly when $\alpha < d$, $a = b^d$ exactly when $\alpha = d$, and $a > b^d$ exactly when $\alpha > d$.
2. (The three cases)
   - (i) If $\alpha < d$, then $T \in \Theta(n^d)$.
   - (ii) If $\alpha = d$, then $T \in \Theta(n^d \ln n)$.
   - (iii) If $\alpha > d$, then $T \in \Theta(n^{\alpha})$.
3. (Sizes of real powers) If $x$, $y$ are real numbers with $x < y$, then $n^x \in O(n^y)$ and $n^y \notin O(n^x)$. Hence in (2)(iii) we have $n^d \in O(T)$ and $T \notin O(n^d)$.
:::

## 직관

문제를 절반 크기의 셋으로 나누면 마스터 정리의 답은 $3^{L(n)}$입니다. 이것이 $n$의 몇 제곱쯤인지 알고 싶을 때가 있습니다. $n = 2^k$이면 $3^{L(n)} = 3^k$입니다. 한편 $2^\alpha = 3$인 수 $\alpha = \log_2 3$을 쓰면 $3^k = (2^\alpha)^k = (2^k)^\alpha = n^\alpha$입니다. 지수 $\alpha$는 약 $1.585$입니다.

그래서 이 항목은 마스터 정리를 다른 말로 옮긴 것입니다. 새로 증명되는 점화식은 없습니다. 얻는 것은 견주기 쉬운 꼴입니다. $a$와 $b^d$을 견주는 대신 두 지수 $\log_b a$와 $d$를 견줍니다. $\log_b a$는 작은 문제의 수가 낳는 지수이고, $d$는 나누고 모으는 일이 낳는 지수입니다. 큰 쪽이 답의 지수가 되고, 같으면 로그가 하나 붙습니다.

이 항목은 리만 적분 강의의 로그와 실수 지수를 씁니다. 앞의 마스터 정리는 그것들을 쓰지 않으므로, 아직 배우지 않았다면 건너뛰어도 됩니다.

## 증명

:::idea
$b$의 실수 거듭제곱은 지수가 커지면 커지므로 $b^\alpha = a$와 $b^d$의 비교는 $\alpha$와 $d$의 비교이다. 나머지는 마스터 정리의 답에서 $L(n)$을 $\ln n$으로, $a^{L_b(n)}$을 $n^\alpha$으로 바꾸는 일이다.
:::

:::hint
$n^{y-x}$이 위로 유계라면 $\ln n$도 위로 유계가 된다. $\ln n \in O(n^{y-x})$을 이용한다.
:::

:::proof
**(1)** $b > 1$이므로 양수의 실수 거듭제곱의 (6)(i)에 의해 $x$에서의 값이 $b^x$인 함수는 순증가이다. 따라서 $b^\alpha < b^d$, $b^\alpha = b^d$, $b^\alpha > b^d$는 차례로 $\alpha < d$, $\alpha = d$, $\alpha > d$와 같다. $b^\alpha = a$이고, 그 항목의 (1)에 의해 실수 거듭제곱 $b^d$은 [[power-of-a-real-number|정수 지수의 거듭제곱]] $b^d$과 같다.

$a \ge 1 = b^0$이므로 같은 까닭으로 $\alpha \ge 0$이다.

**(2)** (1)에 의해 세 경우는 마스터 정리의 세 경우이다. (i)은 그대로이다. (ii)에서 정수 로그와 실수 로그의 (1)에 의해 [[integer-logarithm|정수 로그]] $L(n)$은 $\Theta(\ln n)$에 속하므로, [[asymptotic-notation|큰 O, Ω, Θ]]의 (2)(iii)에 의해 $n^d L(n) \in \Theta(n^d \ln n)$이다. (iii)에서 정수 로그와 실수 로그의 (2)에 의해 $a^{L_b(n)} \in \Theta(n^{\alpha})$이다. 두 경우 모두 $\Theta$의 추이성(큰 O, Ω, Θ의 (1))을 쓴다.

**(3)** $n$이 자연수이면 $n \ge 1$이다. $n = 1$이면 $n^x = n^y = 1$이고, $n > 1$이면 양수의 실수 거듭제곱의 (6)(i)에 의해 $n^x < n^y$이다. 따라서 $n^x \in O(n^y)$이다.

$n^y \in O(n^x)$이라 하자. $\gamma = y - x > 0$으로 두면 $n^y = n^x n^\gamma$이고 $n^x > 0$이므로, 실수 $c > 0$이 있어 큰 $n$에서 $n^\gamma \le c$이다. 정수 로그와 실수 로그의 (3)에 의해 실수 $C > 0$이 있어 큰 $n$에서 $\ln n \le C\,n^\gamma \le Cc$이다. 그런데 [[laws-of-logarithm|로그의 성질]]의 (5)와 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 충분히 큰 모든 자연수 $n$에서 $\ln n > Cc$이다. 모순이다.

(2)의 (iii)에서 $T \in \Theta(n^\alpha)$이고 $d < \alpha$이다. $n^d \in O(n^\alpha)$이고 $n^\alpha \in O(T)$이므로 $n^d \in O(T)$이다. $T \in O(n^d)$이면 $n^\alpha \in O(T)$와 추이성에 의해 $n^\alpha \in O(n^d)$이 되어 앞의 결과와 모순이다.
:::

## 예시와 반례

:::example[지수 $\log_2 3$을 분수로 가두기]
$n \ge 2$에서 $T(n) = 3T(\lfloor n/2 \rfloor) + n$이면 $\alpha = \log_2 3$이고 $d = 1$입니다. $3^5 = 243 < 256 = 2^8$에서 $5\alpha < 8$이고, $3^{12} = 531441 > 524288 = 2^{19}$에서 $12\alpha > 19$입니다. 따라서
$$
1.583 < \tfrac{19}{12} < \alpha < \tfrac{8}{5} = 1.6
$$
입니다. $\alpha > 1$이므로 $T \in \Theta(n^{\alpha})$이고, (3)에 의해 $T \in O(n^{1.6})$입니다.
:::

:::example[지수가 딱 떨어지는 때]
$n \ge 3$에서 $T(n) = 9T(\lfloor n/3 \rfloor) + f(n)$이면 $\alpha = \log_3 9 = 2$입니다.

- $f(n) = n$이면 $\alpha > d = 1$이므로 $\Theta(n^2)$입니다.
- $f(n) = n^2$이면 $\alpha = d$이므로 $\Theta(n^2 \ln n)$입니다.
- $f(n) = n^3$이면 $\alpha < d = 3$이므로 $\Theta(n^3)$입니다.
:::

:::counterexample[$a^{L_b(n)}$과 $n^{\log_b a}$의 값이 다른 예]
$a = 3$, $b = 2$, $n = 1023$이면 $L(1023) = 9$이므로 $3^{L(n)} = 3^9 = 19683$입니다. 한편 $n^{\log_2 3} = 3^{\log_2 1023}$이고 $\log_2 1023$은 $10$에 아주 가까워서 이 값은 약 $58958$입니다. 거의 세 배입니다. [[integer-logarithm-and-real-logarithm|정수 로그와 실수 로그]]의 (2)가 말하듯 차이는 $a = 3$배를 넘지 않으므로 $\Theta$로는 같습니다.
:::

## 확인 질문

:::check[$n \ge 4$에서 $T(n) = a\,T(\lfloor n/4 \rfloor) + n^2$입니다. $T \in \Theta(n^2)$인 자연수 $a$를 모두 구하세요.]
$d = 2$이고 $4^2 = 16$입니다. $a < 16$이면 $T \in \Theta(n^2)$입니다. $a = 16$이면 $T \in \Theta(n^2 \ln n)$인데, $n^2 \ln n \le c\,n^2$이면 $\ln n \le c$이고 [[laws-of-logarithm|로그의 성질]]의 (5)에 의해 큰 $n$에서는 그럴 수 없으므로 $O(n^2)$에 속하지 않습니다. $a > 16$이면 (3)에 의해 $T \notin O(n^2)$입니다. 답은 $1 \le a \le 15$입니다.
:::

:::check[$\log_2 7$이 $2.8$보다 크다는 것을 정수의 거듭제곱만으로 보이세요.]
$5 \log_2 7 > 14$를 보이면 됩니다. $7^5 = 16807 > 16384 = 2^{14}$이므로 성립합니다.
:::
