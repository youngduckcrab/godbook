---
title: 법 pⁿ으로 올리는 보조정리
title_en: Lifting Lemma Modulo Prime Powers
aliases: [합동을 올리는 보조정리, 1 + p의 위수, 법 2ⁿ에서 5의 위수, lifting lemma, order of 1 + p modulo prime powers]
kind: lemma
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 소수 p와 자연수 j에 대하여 x − 1이 pʲ으로는 나누어떨어지고 pʲ⁺¹로는 나누어떨어지지 않으면, p가 2가 아니거나 j ≥ 2일 때 xᵖ − 1은 pʲ⁺¹로는 나누어떨어지고 pʲ⁺²로는 나누어떨어지지 않는다. 이를 거듭 써서 법 pʲ⁺ᵏ에서 x의 위수가 pᵏ임을 얻고, 홀수인 소수 p에서 법 pⁿ의 1 + p의 위수, 법 2ⁿ의 5의 위수, 법 2ⁿ에서 홀수의 2ⁿ⁻²제곱을 구한다.
requires: [even-and-odd, mathematical-induction, prime-number, well-ordering-principle, divisibility, integer-cancellation, greatest-common-divisor, congruence-modulo-n, division-theorem, prime-power-divisors, binomial-coefficient, order-modulo-n, euler-phi-of-prime-power]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5.2절 Existence of Primitive Roots, Example 2.5.10, p.43; 2.6절 Exercises, 연습문제 2.4 (p.45), 2.27, 2.28 (p.47); Answers and Hints, 2장의 4번 (p.149), 27·28번 (p.151); 2.5.1절 Polynomials over Z/pZ, 첫 문장, p.40"
    checked: original
    note: "이 보조정리는 출처에 명제로 없다(책 전체에서 'lift', 'Hensel', '1 + p', '1+p', 'binomial', 'mod p2', 'modulo p2', 'order p' 를 찾았고 2.6절 연습문제와 2장의 답을 처음부터 끝까지 읽었다). 출처에서 가까운 것은 다음이다. 연습문제 2.4(p.45)는 (a + b)^p ≡ a^p + b^p (mod p) 를 묻고, 그 답의 힌트(p.149)는 'Use the binomial theorem and prove that if r ≥ 1, then p divides C(p, r)' 이라고 적는다. 힌트는 조건을 r ≥ 1 로만 적고, r = p 이면 C(p, p) = 1 이다. 연습문제 2.28(p.47)은 홀수인 소수 p 에 대해 법 p² 과 법 pⁿ 의 원시근을 묻고, (a)의 힌트는 위수가 서로소인 두 원소의 곱의 위수를 쓰라고 한다. 연습문제 2.27(p.47)은 (a) 2ⁿ (n ≥ 3) 에 원시근이 없다는 것과 (b) (Z/2ⁿZ)* 가 −1 과 5 로 생성된다는 것을 묻는다. 이 항목의 (5)와 (6)은 그 두 연습문제를 이 사이트에서 풀 때 쓰는 사실이다. (6)의 n = 3, 곧 모든 홀수의 제곱이 법 8 로 1 과 합동이라는 것은 출처 Example 2.5.10(p.43)이 '(Z/8Z)* 의 네 원소는 모두 위수가 2 를 나눈다'고 적는 것, 2.5.1절 첫 문장(p.40)이 x² − 1 이 Z/8Z 에서 네 근 1, 3, 5, 7 을 갖는다고 적는 것과 같은 내용이고, 반례 'p = 2이고 j = 1인 경우의 7'의 ord_8(7) = 2 는 그 한 경우이다. 확인 질문 '법 $64$에서 $5$의 위수는 무엇인가?'는 연습문제 2.27 (b)와 같은 대상(법 2ⁿ 에서의 5)을 다룬다. 이 사이트의 증명은 이항정리를 환 ℤ 에 쓰는 대신 (1)의 전개를 파스칼 규칙과 귀납으로 직접 얻고, 이항계수는 C(p, 2) 하나만 쓴다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(ord 5 법 2ⁿ 의 n = 2, 3 경계, 출처 검색 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]라 하자. $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 이항계수 $C(i, k)$는 [[binomial-coefficient|이항계수]]의 정수이다. 합동은 [[congruence-modulo-n|합동]], 법 $n$에서의 위수 $\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]]의 것이다. 아래 (2)–(4)에서 쓰는 다음 조건을 **(가정 A)**라 부른다: $j$가 자연수이고 $x$가 정수이며 $x \equiv 1 \pmod{p^j}$이고 $x \not\equiv 1 \pmod{p^{j+1}}$이며, $p \ne 2$이거나 $j \ge 2$이다.

1. ($1 + u$의 거듭제곱) 정수 $u$와 $0$ 이상인 정수 $i$마다
   $$
   \begin{aligned}
   (1 + u)^i &= 1 + iu \\
   &\quad + C(i, 2)u^2 + u^3 d
   \end{aligned}
   $$
   인 정수 $d$가 있다.
2. (한 단계 올리기) (가정 A) 아래 $x^p \equiv 1 \pmod{p^{j+1}}$이고 $x^p \not\equiv 1 \pmod{p^{j+2}}$이다.
3. (거듭 올리기) (가정 A) 아래 $0$ 이상인 모든 정수 $k$에 대하여 $x^{p^k} \equiv 1 \pmod{p^{j+k}}$이고 $x^{p^k} \not\equiv 1 \pmod{p^{j+k+1}}$이다.
4. (위수) (가정 A) 아래 $0$ 이상인 모든 정수 $k$에 대하여 $\gcd(x, p^{j+k}) = 1$이고 $\operatorname{ord}_{p^{j+k}}(x) = p^k$이다.
5. ($1 + p$와 $5$의 위수)
   - (i) $p \ne 2$이면 모든 자연수 $n$에 대하여 $\gcd(1 + p, p^n) = 1$이고 $\operatorname{ord}_{p^n}(1 + p) = p^{n-1}$이다.
   - (ii) $n \ge 2$인 모든 정수 $n$에 대하여 $\gcd(5, 2^n) = 1$이고 $\operatorname{ord}_{2^n}(5) = 2^{n-2}$이다.
6. (법 $2^n$에서 홀수의 거듭제곱) $n \ge 3$인 정수 $n$과 홀수 $x$에 대하여 $x^{2^{n-2}} \equiv 1 \pmod{2^n}$이다.
:::

:::english
Let $p$ be a prime. For an integer $k \ge 0$ the integer power $a^k$ ($a^0 = 1$) is that of the entry on prime powers and their divisors, and the binomial coefficient $C(i, k)$ is the integer of the entry on binomial coefficients. Congruence is that of the entry on congruence modulo $n$, and the order modulo $n$, $\operatorname{ord}_n$, is that of the entry on the order modulo $n$. The following condition, used in (2)–(4) below, is called **(Hypothesis A)**: $j$ is a natural number, $x$ is an integer with $x \equiv 1 \pmod{p^j}$ and $x \not\equiv 1 \pmod{p^{j+1}}$, and $p \ne 2$ or $j \ge 2$.

1. (Powers of $1 + u$) For every integer $u$ and every integer $i \ge 0$ there is an integer $d$ with
   $$
   \begin{aligned}
   (1 + u)^i &= 1 + iu \\
   &\quad + C(i, 2)u^2 + u^3 d.
   \end{aligned}
   $$
2. (Lifting one step) Under (Hypothesis A), $x^p \equiv 1 \pmod{p^{j+1}}$ and $x^p \not\equiv 1 \pmod{p^{j+2}}$.
3. (Repeated lifting) Under (Hypothesis A), for every integer $k \ge 0$, $x^{p^k} \equiv 1 \pmod{p^{j+k}}$ and $x^{p^k} \not\equiv 1 \pmod{p^{j+k+1}}$.
4. (Order) Under (Hypothesis A), for every integer $k \ge 0$, $\gcd(x, p^{j+k}) = 1$ and $\operatorname{ord}_{p^{j+k}}(x) = p^k$.
5. (Orders of $1 + p$ and of $5$)
   - (i) If $p \ne 2$, then for every natural number $n$, $\gcd(1 + p, p^n) = 1$ and $\operatorname{ord}_{p^n}(1 + p) = p^{n-1}$.
   - (ii) For every integer $n \ge 2$, $\gcd(5, 2^n) = 1$ and $\operatorname{ord}_{2^n}(5) = 2^{n-2}$.
6. (Powers of odd numbers modulo $2^n$) For an integer $n \ge 3$ and an odd integer $x$, $x^{2^{n-2}} \equiv 1 \pmod{2^n}$.
:::

## 직관

$x \equiv 1 \pmod{p^j}$이고 $x \not\equiv 1 \pmod{p^{j+1}}$이라는 것은, $x - 1$을 나누는 $p$의 거듭제곱 가운데 가장 큰 것이 정확히 $p^j$라는 뜻입니다. (2)는 $x$를 $p$제곱하면 이 지수가 정확히 하나 올라간다고 말합니다. $x = 1 + u$로 쓰고 (1)로 펼치면 $x^p - 1 = pu + C(p, 2)u^2 + u^3 d$이고, 첫째 항 $pu$는 $p^{j+1}$로 나누어떨어지되 $p^{j+2}$로는 나누어떨어지지 않으며, 나머지 두 항은 $p^{j+2}$로 나누어떨어집니다. 그래서 합도 첫째 항과 같은 모양이 됩니다.

현미경의 배율에 비유할 수 있습니다. $x - 1$이 $p$로 몇 번 나누어떨어지는지를 "$1$에 얼마나 가까운가"로 보면, $p$제곱할 때마다 배율이 한 단계씩 정확히 올라갑니다. 그래서 $p^{j+k}$로 처음 $1$과 합동이 되는 거듭제곱은 $x^{p^k}$이고, 위수가 $p^k$입니다((3), (4)).

(가정 A)의 "$p \ne 2$이거나 $j \ge 2$"는 둘째 항 $C(p, 2)u^2$에서 쓰입니다. $p \ne 2$이면 $p$가 $C(p, 2)$를 나누므로 둘째 항이 $p^{2j+1}$로 나누어떨어지고, $p = 2$이면 $C(2, 2) = 1$이어서 $u^2$이 $2^{2j}$로만 나누어떨어지므로 $2j \ge j + 2$, 곧 $j \ge 2$가 필요합니다. 셋째 항과 둘째 항의 지수 비교에서는 $j \ge 1$이 쓰입니다. $p = 2$, $j = 1$이면 둘째 항이 첫째 항과 같은 크기가 되어 서로 더해져 지수가 둘 이상 올라갈 수 있습니다(아래 반례).

## 증명

:::idea
$x - 1 = p^j t$($p \nmid t$)로 두고 $(1 + u)^p$를 펼쳐 $x^p - 1 = p^{j+1}(t + pB)$ 꼴로 쓴다. $t + pB$는 $p$로 나누어떨어지지 않는다. 이 한 단계를 귀납으로 되풀이하고, 위수는 $p^k$의 약수가 $p$의 거듭제곱뿐이라는 것으로 정한다.
:::

:::hint
(1)은 $i$에 대한 귀납이다. 파스칼 규칙으로 $C(i + 1, 2) = i + C(i, 2)$이다.
:::

:::hint
$p \ne 2$이면 $0 < 2 < p$이므로 $p \mid C(p, 2)$이다. $p = 2$이면 $x^2 = 1 + 2u + u^2$을 직접 쓴다.
:::

:::hint
(4)에서 위수가 $p^i$($i < k$)이면 $x^{p^{k-1}} \equiv 1 \pmod{p^{j+k}}$가 되어 (3)의 $k - 1$에 어긋난다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이다. 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이고, 자연수 $k$의 양의 약수 $d$가 $1 \le d \le k$를 만족한다는 것은 소수의 진술에 있다. "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$), "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "이항계수의 ($k$)"는 [[binomial-coefficient|이항계수]]의 ($k$)이다. 거듭제곱의 지수법칙 (1)의 (i)–(iii)을 지수의 계산에 쓸 때마다 적지 않는다. 예를 들어 $p^a \cdot p^b = p^{a+b}$, $(p^a)^2 = p^{2a}$, $u^2 = u \cdot u$, $u^3 = u^2 \cdot u$이다. 귀납은 [[mathematical-induction|수학적 귀납법]]의 시작점이 $0$이나 $3$인 꼴이다. 거듭제곱의 (2)에 의해 $p \ge 2$이고 $p^k \ge 1$이다.

**(1)** $u$를 정하고 $i$에 대한 귀납으로 보인다. $i = 0$이면 $0$제곱의 정의에 의해 $(1 + u)^0 = 1$이고, 이항계수의 정의에 의해 $C(0, 2) = 0$이므로 $d = 0$으로 두면 $1 + 0 \cdot u + 0 \cdot u^2 + u^3 \cdot 0 = 1$이다.

$i \ge 0$에서 $(1 + u)^i = 1 + iu + C(i, 2)u^2 + u^3 d$라 하자. 거듭제곱의 (1)의 (i)에 의해 $(1 + u)^{i+1} = (1 + u)^i (1 + u)$이고, 펼치면
$$
\begin{aligned}
(1 + u)^{i+1} &= 1 + (i + 1)u \\
&\quad + \bigl(i + C(i, 2)\bigr)u^2 \\
&\quad + u^3\bigl(C(i, 2) + d + ud\bigr)
\end{aligned}
$$
이다. 파스칼 규칙과 이항계수의 (2)($C(i, 1) = i$)에 의해 $C(i + 1, 2) = C(i, 1) + C(i, 2) = i + C(i, 2)$이고, $C(i, 2) + d + ud$는 정수이다. 따라서 $i + 1$에서도 성립한다.

**(2)** [[congruence-modulo-n|합동]]의 정의에 의해 $x - 1 = p^j t$인 정수 $t$가 있다. $p \mid t$라면 $t = ps$인 정수 $s$가 있어 $x - 1 = p^{j+1} s$이므로 $x \equiv 1 \pmod{p^{j+1}}$이 되어 가정에 어긋난다. 따라서 $p \nmid t$이다. $u = p^j t$로 두면 $x = 1 + u$이다.

$x^p - 1 = p^{j+1}(t + pB)$인 정수 $B$가 있음을 보인다.

- $p \ne 2$인 경우. $p \ge 2$이고 $p \ne 2$이므로 (Z5)에 의해 $p > 2$이고 (Z1)에 의해 $p \ge 3$이다. (1)을 $i = p$에 쓰면 $x^p = 1 + pu + C(p, 2)u^2 + u^3 d$인 정수 $d$가 있다. $0 < 2 < p$이므로 이항계수의 (5)에 의해 $C(p, 2) = pw$인 정수 $w$가 있다. $j \ge 1$이므로 $j - 1$과 $2j - 2$는 $0$ 이상인 정수이고, $1 + 2j = (j + 2) + (j - 1)$, $3j = (j + 2) + (2j - 2)$이다. 따라서
  $$
  \begin{aligned}
  pu &= p^{j+1} t, \\
  C(p, 2)u^2 &= p^{2j+1} w t^2 \\
  &= p^{j+2} \cdot p^{j-1} w t^2, \\
  u^3 d &= p^{3j} t^3 d \\
  &= p^{j+2} \cdot p^{2j-2} t^3 d
  \end{aligned}
  $$
  이고, $B = p^{j-1} w t^2 + p^{2j-2} t^3 d$로 두면 $x^p - 1 = p^{j+1} t + p^{j+2} B = p^{j+1}(t + pB)$이다.
- $p = 2$이고 $j \ge 2$인 경우. $x^2 = (1 + u)(1 + u) = 1 + 2u + u^2$이다. $j - 2$는 $0$ 이상인 정수이고 $2j = (j + 2) + (j - 2)$이므로 $u^2 = 2^{2j} t^2 = 2^{j+2} \cdot 2^{j-2} t^2$이다. $B = 2^{j-2} t^2$으로 두면 $x^2 - 1 = 2^{j+1} t + 2^{j+2} B = 2^{j+1}(t + 2B)$이다.

(가정 A)에 의해 두 경우 가운데 하나가 성립한다. 따라서 $x^p - 1 = p^{j+1}(t + pB)$이고 $x^p \equiv 1 \pmod{p^{j+1}}$이다. $x^p \equiv 1 \pmod{p^{j+2}}$라면 $x^p - 1 = p^{j+2} z$인 정수 $z$가 있어 $p^{j+1}(t + pB) = p^{j+1} \cdot pz$이다. $p^{j+1} \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $t + pB = pz$이고, $t = p(z - B)$이므로 $p \mid t$가 되어 위에 어긋난다. 따라서 $x^p \not\equiv 1 \pmod{p^{j+2}}$이다.

**(3)** $k$에 대한 귀납으로 보인다. $k = 0$이면 $p^0 = 1$이고 $x^1 = x$이므로 (가정 A) 그대로이다.

$k \ge 0$에서 성립한다고 하자. $y = x^{p^k}$, $j' = j + k$로 두면 $j'$은 자연수이고 $j' \ge j$이며, 귀납 가정에 의해 $y \equiv 1 \pmod{p^{j'}}$이고 $y \not\equiv 1 \pmod{p^{j'+1}}$이다. $p \ne 2$이거나, $j \ge 2$이어서 (Z6)에 의해 $j' \ge 2$이다. 곧 $y$와 $j'$이 (가정 A)를 만족하므로 (2)에 의해 $y^p \equiv 1 \pmod{p^{j'+1}}$이고 $y^p \not\equiv 1 \pmod{p^{j'+2}}$이다. 거듭제곱의 (1)의 (iii)과 (i)에 의해 $y^p = x^{p^k \cdot p} = x^{p^{k+1}}$이고 $j' + 1 = j + (k + 1)$이므로 $k + 1$에서도 성립한다.

**(4)** $x - 1 = p^j t$이고 $j \ge 1$이므로 $x = 1 + p \cdot p^{j-1} t$이다. $p \mid x$라면 $x = pa$인 정수 $a$가 있어 $1 = p(a - p^{j-1}t)$이므로 $p$는 $1$의 양의 약수이고 $p \le 1$이 되어 $p \ge 2$에 어긋난다((L1)). 따라서 $p \nmid x$이고, $j + k$는 자연수이므로 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (1)에 의해 $\gcd(x, p^{j+k}) = 1$이다.

$e = \operatorname{ord}_{p^{j+k}}(x)$라 하자. (3)에 의해 $x^{p^k} \equiv 1 \pmod{p^{j+k}}$이므로 위수의 (2)에 의해 $e \mid p^k$이다. 위수의 (1)에 의해 $e$는 자연수이므로 거듭제곱의 (3)에 의해 $e = p^i$이고 $0 \le i \le k$인 정수 $i$가 있다. $i < k$라 하자. 그러면 $k \ge 1$이고 (Z1)에 의해 $i \le k - 1$이므로 거듭제곱의 (2)에 의해 $p^i \mid p^{k-1}$, 곧 $e \mid p^{k-1}$이고, 위수의 (2)에 의해 $x^{p^{k-1}} \equiv 1 \pmod{p^{j+k}}$이다. 그런데 (3)을 $k - 1$에 쓰면 $x^{p^{k-1}} \not\equiv 1 \pmod{p^{j+(k-1)+1}}$이고 $j + (k - 1) + 1 = j + k$이므로 모순이다. 따라서 (Z5)에 의해 $i = k$이고 $e = p^k$이다.

**(5)** (i) $x = 1 + p$, $j = 1$로 둔다. $(1 + p) - 1 = p = p^1 \cdot 1$이므로 $1 + p \equiv 1 \pmod p$이다. $1 + p \equiv 1 \pmod{p^2}$이라면 $p = p^2 c = p \cdot pc$인 정수 $c$가 있고, 소거 법칙의 2에 의해 $1 = pc$이므로 $p$는 $1$의 양의 약수가 되어 $p \le 1$, 곧 $p \ge 2$에 어긋난다. 따라서 $1 + p \not\equiv 1 \pmod{p^2}$이고, $p \ne 2$이므로 $x = 1 + p$와 $j = 1$은 (가정 A)를 만족한다. 자연수 $n$에 대하여 $k = n - 1 \ge 0$으로 (4)를 쓰면 $\gcd(1 + p, p^n) = 1$이고 $\operatorname{ord}_{p^n}(1 + p) = p^{n-1}$이다.

(ii) $2$의 양의 약수 $d$는 $1 \le d \le 2$이고, $d \ne 1$이면 (Z5)와 (Z1)에 의해 $d \ge 2$이므로 (L2)에 의해 $d = 2$이다. 따라서 $2$는 소수이고 (1)–(4)를 소수 $2$에 쓸 수 있다. $x = 5$, $j = 2$로 둔다. $5 - 1 = 4 = 2^2 \cdot 1$이므로 $5 \equiv 1 \pmod 4$이다. $5 \equiv 1 \pmod 8$이라면 $4 = 8c$인 정수 $c$가 있는데, $c \le 0$이면 (Z2)에 의해 $8c \le 0 < 4$이고 $c \ge 1$이면 (Z3)에 의해 $8c \ge 8 > 4$이어서((Z5), (Z1)) 어느 쪽도 $8c = 4$가 아니다. 따라서 $5 \not\equiv 1 \pmod 8$이고, $j = 2 \ge 2$이므로 $x = 5$와 $j = 2$는 소수 $2$에 대해 (가정 A)를 만족한다. $n \ge 2$에 대하여 $k = n - 2 \ge 0$으로 (4)를 쓰면 $\gcd(5, 2^n) = 1$이고 $\operatorname{ord}_{2^n}(5) = 2^{n-2}$이다.

**(6)** $n$에 대한 귀납으로 보인다. $n = 3$이면 $2^{n-2} = 2$이다. $x$가 홀수이므로 $x = 2s + 1$인 정수 $s$가 있고 $x^2 - 1 = 4s^2 + 4s = 4s(s + 1)$이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 $s$는 짝수이거나 홀수이다. $s = 2a$이면 $s(s + 1) = 2 \cdot a(s + 1)$이고, $s = 2a + 1$이면 $s + 1 = 2(a + 1)$이어서 $s(s + 1) = 2 \cdot s(a + 1)$이다. 어느 경우든 $s(s + 1) = 2b$인 정수 $b$가 있어 $x^2 - 1 = 8b$이고, $x^2 \equiv 1 \pmod 8$이다.

$n \ge 3$에서 $x^{2^{n-2}} \equiv 1 \pmod{2^n}$이라 하자. $y = x^{2^{n-2}}$으로 두면 $y = 1 + 2^n w$인 정수 $w$가 있고
$$
\begin{aligned}
y^2 &= 1 + 2^{n+1} w + 2^{2n} w^2 \\
&= 1 + 2^{n+1}\bigl(w + 2^{n-1} w^2\bigr)
\end{aligned}
$$
이다($2n = (n + 1) + (n - 1)$). 거듭제곱의 (1)의 (iii)과 (i)에 의해 $y^2 = x^{2^{n-2} \cdot 2} = x^{2^{n-1}}$이고 $(n + 1) - 2 = n - 1$이므로 $x^{2^{(n+1)-2}} \equiv 1 \pmod{2^{n+1}}$이다.
:::

## 예시와 반례

:::example[법 343에서 8의 위수]
$p = 7$로 둡니다. $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2, \dots, 6$은 $7$을 나누지 않고, $7$의 양의 약수는 $1$과 $7$뿐이어서 $7$은 소수입니다. $8 = 1 + 7$이므로 (5)의 (i)에 의해 $\operatorname{ord}_{7^n}(8) = 7^{n-1}$이고, 특히 $\operatorname{ord}_{49}(8) = 7$, $\operatorname{ord}_{343}(8) = 49$입니다.

(2)를 수로 확인해 봅니다. $8^7 = 2^{21} = 2097152$이고 $8^7 - 1 = 2097151 = 49 \cdot 42799$입니다. 또 $2097151 = 343 \cdot 6114 + 49$이고 $0 < 49 < 343$이므로 나눗셈 정리의 유일성에 의해 $343 \nmid 8^7 - 1$입니다. 곧 $8^7 \equiv 1 \pmod{49}$이고 $8^7 \not\equiv 1 \pmod{343}$입니다.
:::

:::counterexample[p = 2이고 j = 1인 경우의 7]
$x = 7$이면 $7 - 1 = 6 = 2 \cdot 3$이고 $6 = 4 \cdot 1 + 2$이므로 $7 \equiv 1 \pmod 2$, $7 \not\equiv 1 \pmod 4$입니다. 곧 $p = 2$, $j = 1$에서 (가정 A)의 처음 두 합동은 성립하지만 "$p \ne 2$이거나 $j \ge 2$"는 성립하지 않습니다. 이때 $7^2 - 1 = 48 = 8 \cdot 6 = 16 \cdot 3$이므로 $7^2 \equiv 1 \pmod 8$이어서 (2)의 둘째 결론 $x^2 \not\equiv 1 \pmod{2^{j+2}}$가 깨지고, 지수가 둘 올라갑니다. (4)를 $k = 2$에 쓴 것처럼 읽으면 $\operatorname{ord}_8(7) = 4$가 되어야 하지만, 실제로는 $7^2 \equiv 1 \pmod 8$이고 $7 \not\equiv 1 \pmod 8$이어서 $\operatorname{ord}_8(7) = 2$입니다. 위 직관에서 말한 대로 $u = 6$일 때 $2u = 12$와 $u^2 = 36$이 둘 다 $4$로만 나누어떨어지는 같은 크기의 항이어서, 더한 $48$이 $16$으로 나누어떨어집니다.
:::

## 확인 질문

:::check[법 $64$에서 $5$의 위수는 무엇인가?]
$16$입니다. $64 = 2^6$이므로 (5)의 (ii)를 $n = 6$에 쓰면 $\operatorname{ord}_{64}(5) = 2^{4} = 16$입니다.
:::

:::check[법 $81$에서 $10$의 위수는 무엇인가?]
$9$입니다. $10 - 1 = 9 = 3^2$이고, $9 = 27 \cdot 0 + 9$이므로 $10 \not\equiv 1 \pmod{27}$입니다. $3$의 양의 약수 $d$는 $1 \le d \le 3$이고 $3 = 2 \cdot 1 + 1$이므로 $2 \nmid 3$이어서 $3$은 소수이고, $3 \ne 2$이므로 $x = 10$, $j = 2$는 (가정 A)를 만족합니다. $81 = 3^{2+2}$이므로 (4)를 $k = 2$에 쓰면 $\operatorname{ord}_{81}(10) = 3^2 = 9$입니다.
:::
