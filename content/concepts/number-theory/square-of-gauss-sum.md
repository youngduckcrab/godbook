---
title: 가우스 합의 제곱
title_en: Square of a Gauss Sum
aliases: [가우스 합의 제곱 공식, square of the Gauss sum, Gauss sum squared]
kind: theorem
field: number-theory
msc: ["11A15", "11T24"]
level: undergrad
summary: 홀수인 소수 p = 2m + 1 과 p* = (−1)ᵐp 에 대하여, 위수가 p 인 원소로 만든 가우스 합이 𝔤₁𝔤₋₁ = p·1 과 𝔤₁² = p*·1 을 만족하고 0 이 아니라는 것을, p − 1 로 나누지 않고 합의 재배열과 르장드르 기호의 합으로 보인다.
requires: [prime-number, divisibility, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, euler-phi-function, multiplication-permutes-reduced-residues, prime-power-divisors, quadratic-residue, legendre-symbol, legendre-symbol-of-minus-one, integers-modulo-n, power-in-a-group, order-of-an-element, ring, ring-basic-properties, field, finite-integral-domain-is-a-field, characteristic-of-a-ring, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, field-with-element-of-prime-order, sum-of-powers-of-element-of-order-p, gauss-sum]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.4절 A Proof of Quadratic Reciprocity Using Gauss Sums, Proposition 4.4.5 (진술 p.82, 증명 pp.84–85), Sage Example 4.4.6 (p.83). 4.6절 Exercise 4.4 (p.90)
    checked: original
    note: "출처 Proposition 4.4.5(p.82)는 복소수 ζ = e^(2πi/p) 의 가우스 합에 대하여 p ∤ a 이면 g_a² = (−1)^((p−1)/2) p 라고 진술한다. 출처의 증명(pp.84–85)은 Σ_{a=0}^{p−1} g_a g_{−a} 를 두 가지로 계산한다. 한쪽은 Lemma 4.4.10 으로 (p − 1)(−1)^((p−1)/2) g₁² (식 (4.4.2))이고, 다른 쪽은 정의를 펼친 삼중 합과 Lemma 4.4.8 로 p(p − 1) 이며, 'Equate (4.4.2) and the above equality, then cancel (p − 1)'(p.85, PDF 92쪽 그림으로 확인)로 g₁² 을 얻는다. 복소수에서는 p − 1 ≠ 0 이라 약분할 수 있지만, 이 항목의 체는 표수가 p − 1 을 나눌 수 있다(반례 '표수 3인 체에서 6으로 나누기'). 그래서 이 항목은 합 하나 𝔤₁𝔤₋₁ 만 펼치고, 바깥 첨자를 고정한 안쪽 합을 곱셈으로 다시 늘어놓은 뒤 위수가 p 인 원소의 거듭제곱의 합과 르장드르 기호의 합 0 으로 (2)를 직접 얻는다. 출처의 식 (4.4.2) 쪽은 a = 0 항이 0 이라는 것을 말하지 않고 a ≢ 0 의 값 p − 1 개를 더한다. (1)과 (4)는 이 항목의 증명과 뒤 항목이 쓰는 사실을 진술에 올린 것이다. 반례 'p = 7에서 제곱과 곱'의 𝔤₋₁ = −𝔤₁ 은 출처의 증명(p.84)이 Lemma 4.4.10 으로 g_a g_{−a} = (−1/p) g₁² 을 얻는 것과 같은 발상이다. 출처는 p* 를 4.4.1절(p.85)에서 p* = (−1)^((p−1)/2) p 로 정한다. 예시 '법 29에서 p = 7의 가우스 합'은 출처 Sage Example 4.4.6(p.83)이 p = 7 에서 g_a² 이 모두 −7 임을 보인 것과 같은 p 의 같은 결론을 다른 체에서 본 것이고, 확인 질문 '$p = 13$일 때 $\\mathfrak{g}_1^2$과 $\\mathfrak{g}_5^2$은 무엇인가?'는 같은 Sage Example 의 p = 13(모두 13)과 같은 결론이다. 출처 연습문제 4.4(p.90)의 힌트 (2c + 1)² = −3 은 p = 3 에서 이 항목의 (3)과 같은 등식이다(위수가 3 인 c 에서 𝔤₁ = c − c² = 2c + 1)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(이차 상호법칙 증명 통독: 프로베니우스 계산, 오일러 판정법을 법 q 에, 소거와 ±1 의 합동). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다고 하자. $\left(\frac{n}{p}\right)$은 [[legendre-symbol|르장드르 기호]]이고 분수가 아니라 정수이다. $F$가 [[field|체]]이고 $\zeta \in F^{\times}$가 $\operatorname{ord}(\zeta) = p$인 원소이며, $\mathfrak{g}_a$는 $\zeta$에 관한 [[gauss-sum|가우스 합]]이다. $F^{\times}$, $\zeta^k$, $\operatorname{ord}$, 정수배 $c \cdot x$는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 진술 첫머리의 것이고, $x \in F$의 $x^2$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 정수 $(-1)^m$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱이고, 정수
$$
p^* = (-1)^m p
$$
로 둔다.

1. (첨자의 작은 사실) $1 \le t \le p - 1$인 정수 $t$에 대하여, $p \mid t - 1$인 것은 정확히 $t = 1$일 때이다.
2. ($\mathfrak{g}_1$과 $\mathfrak{g}_{-1}$의 곱) $\mathfrak{g}_1 \mathfrak{g}_{-1} = p \cdot 1$이다.
3. (제곱) $\mathfrak{g}_1^2 = p^* \cdot 1$이다. 더 일반으로, $p \nmid a$인 정수 $a$에 대하여 $\mathfrak{g}_a^2 = p^* \cdot 1$이다.
4. ($0$이 아니다) $p^* \cdot 1 \ne 0$이고 $\mathfrak{g}_1 \ne 0$이다. $p \nmid a$인 정수 $a$에 대하여 $\mathfrak{g}_a \ne 0$이다.
:::

:::english
Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. $\left(\frac{n}{p}\right)$ is the Legendre symbol; it is an integer, not a fraction. Let $F$ be a field, $\zeta \in F^{\times}$ an element with $\operatorname{ord}(\zeta) = p$, and $\mathfrak{g}_a$ the Gauss sum with respect to $\zeta$. $F^{\times}$, $\zeta^k$, $\operatorname{ord}$ and integer multiples $c \cdot x$ are as at the beginning of the statement of the entry on a finite field with an element of prime order, and $x^2$ for $x \in F$ is as in the entry on finite products and powers in a commutative ring. The integer $(-1)^m$ is the integer power of the entry on prime powers and their divisors, and we put
$$
p^* = (-1)^m p.
$$

1. (A small fact on indices) For an integer $t$ with $1 \le t \le p - 1$, $p \mid t - 1$ exactly when $t = 1$.
2. (Product of $\mathfrak{g}_1$ and $\mathfrak{g}_{-1}$) $\mathfrak{g}_1 \mathfrak{g}_{-1} = p \cdot 1$.
3. (Square) $\mathfrak{g}_1^2 = p^* \cdot 1$. More generally, for an integer $a$ with $p \nmid a$, $\mathfrak{g}_a^2 = p^* \cdot 1$.
4. (Nonzero) $p^* \cdot 1 \ne 0$ and $\mathfrak{g}_1 \ne 0$. For an integer $a$ with $p \nmid a$, $\mathfrak{g}_a \ne 0$.
:::

## 직관

출처가 복소수로 계산하는 가우스 합(예를 들어 $p = 5$의 $g_2 = -\sqrt{5}$)은 제곱하면 부호까지 정해진 정수 $\pm p$가 됩니다. 이 항목은 같은 등식을 아무 체에서나 정수배 $p^* \cdot 1$로 말합니다. 제곱근이나 크기는 쓰지 않습니다.

계산의 중심은 (2)입니다. $\mathfrak{g}_1 \mathfrak{g}_{-1}$을 펼치면 $(p - 1)^2$개의 항이 생기는데, 바깥 첨자 $n$을 고정하고 안쪽 첨자를 $nt$의 나머지로 다시 늘어놓으면 르장드르 기호가 $\left(\frac{t}{p}\right)$ 하나로 줄고, $\zeta$의 지수가 $n(t - 1)$이 됩니다. 그러면 $n$에 대한 합은 [[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]으로, $t = 1$에서 $(p - 1) \cdot 1$, 나머지 $t$에서 $-1$이 되고, 남은 것은 르장드르 기호의 합입니다. 그 합이 $0$이라는 것으로 $p \cdot 1$이 나옵니다. 이 계산은 어느 단계에서도 $p - 1$로 나누지 않습니다.

(3)은 $\mathfrak{g}_{-1} = \left(\frac{-1}{p}\right) \cdot \mathfrak{g}_1$을 (2)에 넣은 것이고, $\left(\frac{-1}{p}\right) = (-1)^m$이 $p^*$의 부호가 됩니다. (4)에서 $\mathfrak{g}_1 \ne 0$인 까닭은 위수가 $p$인 원소를 갖는 체에서 $p \cdot 1 \ne 0$이기 때문입니다.

## 증명

:::idea
$\mathfrak{g}_1 \mathfrak{g}_{-1}$을 이중 합으로 펼치고 순서를 바꾼 뒤, 바깥 첨자 $n$마다 안쪽 첨자 $j$를 $j \equiv nt$인 $t$로 바꾼다. 항이 $\left(\frac{t}{p}\right) \cdot \zeta^{n(t-1)}$이 되므로 다시 순서를 바꾸어 $n$에 대한 거듭제곱의 합을 계산하고, 르장드르 기호의 합이 $0$이라는 것을 쓴다. (3)은 (2)에 $\mathfrak{g}_{-1} = \left(\frac{-1}{p}\right) \cdot \mathfrak{g}_1$을 넣는다.
:::

:::hint
$\left(\frac{nt}{p}\right)\left(\frac{n}{p}\right)$은 무엇인가요? $n$은 $p$로 나누어떨어지지 않으므로 [[legendre-symbol|르장드르 기호]]의 (5)를 쓸 수 있습니다.
:::

:::hint
$\sum_{n=1}^{p-1} \zeta^{n(t-1)}$은 [[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]의 (2)를 $a = t - 1$에 쓴 것입니다. $t - 1$이 $p$의 배수인 $t$는 몇 개인가요?
:::

:::proof
아래에서 "원소 항목의 ($k$)"는 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 ($k$), "가우스 합의 ($k$)"는 [[gauss-sum|가우스 합]]의 ($k$), "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$), "유한 합의 ($k$)"는 [[finite-sums-in-a-ring|환의 유한 합]]의 ($k$), "재배열의 ($k$)"는 [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 ($k$)이다. (Z1)은 [[prime-number|소수]]의 진술에서, (Z5), (Z7), (L1), (L2)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. 이차잉여의 (5)에 의해 $p \ge 3$이다. $N = p - 1$이라 하면 $N \ge 2$이다. $F$의 원소 $1$의 덧셈의 역원을 $-1$로 쓴다.

**(1)** $t = 1$이면 $t - 1 = 0 = p \cdot 0$이므로 $p \mid t - 1$이다. 거꾸로 $p \mid t - 1$이라 하자. (Z7)에 의해 $0 \le t - 1 \le p - 2$이다. $t - 1 \ge 1$이면 $t - 1$은 자연수이고 $p$는 그 양의 약수이므로, 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le t - 1 \le p - 2$가 되어 (L1)에 어긋난다($p - 2 < p$). 따라서 (Z5)와 (Z1)에 의해 $t - 1 \le 0$이고, (L2)에 의해 $t - 1 = 0$, 곧 $t = 1$이다.

**(2)** $1 \le j \le N$, $1 \le n \le N$인 정수 $j$, $n$에 대하여 $1 \cdot j = j$, $(-1)n = -n$이므로 가우스 합의 정의에 의해
$$
\begin{aligned}
\mathfrak{g}_1 &= \sum_{j=1}^{N} \left(\frac{j}{p}\right) \cdot \zeta^{j}, \\
\mathfrak{g}_{-1} &= \sum_{n=1}^{N} \left(\frac{n}{p}\right) \cdot \zeta^{-n}
\end{aligned}
$$
이다. 재배열의 (6)에 의해 $\mathfrak{g}_1 \mathfrak{g}_{-1}$은 $j$번째 항이 $\sum_{n=1}^{N} \bigl(\left(\frac{j}{p}\right) \cdot \zeta^{j}\bigr)\bigl(\left(\frac{n}{p}\right) \cdot \zeta^{-n}\bigr)$인 합이다. 가우스 합의 (1)의 (ii)와 원소 항목의 (2)의 (ii)에 의해 각 항은
$$
u_{j,n} = \Bigl(\left(\frac{j}{p}\right)\left(\frac{n}{p}\right)\Bigr) \cdot \zeta^{j-n}
$$
이므로, 유한 합의 (3)과 재배열의 (4)에 의해
$$
\mathfrak{g}_1 \mathfrak{g}_{-1} = \sum_{n=1}^{N} \sum_{j=1}^{N} u_{j,n}
$$
이다.

$n$을 하나 고정한다. [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $P_p = \{1, \dots, N\}$이므로 $\gcd(n, p) = 1$이고, $p \ge 2$이므로 [[multiplication-permutes-reduced-residues|법과 서로소인 수를 곱한 나머지의 재배열]]의 (1), (2)에 의해, $nt$를 $p$로 나눈 나머지 $\mu_n(t)$로 정한 $\mu_n : \{1, \dots, N\} \to \{1, \dots, N\}$은 전단사이고 모든 $t$에서 $\mu_n(t) \equiv nt \pmod p$이다. 재배열의 (2)에 의해 $\sum_{j=1}^{N} u_{j,n} = \sum_{t=1}^{N} u_{\mu_n(t),n}$이다.

$1 \le t \le N$인 $t$를 하나 잡자. 기호의 (2)에 의해 $\left(\frac{\mu_n(t)}{p}\right) = \left(\frac{nt}{p}\right)$이다. $n$은 자연수이므로, $p \mid n$이면 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le n \le p - 1$이 되어 (L1)에 어긋난다. 따라서 $p \nmid n$이다. 기호의 (4)와 (5)에 의해
$$
\left(\frac{nt}{p}\right)\left(\frac{n}{p}\right) = \left(\frac{n^2 t}{p}\right) = \left(\frac{t}{p}\right)
$$
이다. 또 합동의 반사성([[congruence-is-an-equivalence-relation|합동은 동치관계]]의 (1))과 [[congruence-arithmetic|합동의 계산]]의 (4)에 의해 $\mu_n(t) - n \equiv nt - n = n(t - 1) \pmod p$이므로, 원소 항목의 (2)의 (iii)에 의해 $\zeta^{\mu_n(t) - n} = \zeta^{n(t-1)}$이다. 따라서 $u_{\mu_n(t),n} = \left(\frac{t}{p}\right) \cdot \zeta^{n(t-1)}$이고, 유한 합의 (3)에 의해
$$
\mathfrak{g}_1 \mathfrak{g}_{-1} = \sum_{n=1}^{N} \sum_{t=1}^{N} \left(\frac{t}{p}\right) \cdot \zeta^{n(t-1)}
$$
이다.

재배열의 (4)로 다시 순서를 바꾸고 유한 합의 (6)의 (iii)으로 정수 $\left(\frac{t}{p}\right)$를 꺼내면, $w_t = \sum_{n=1}^{N} \zeta^{(t-1)n}$에 대하여
$$
\mathfrak{g}_1 \mathfrak{g}_{-1} = \sum_{t=1}^{N} \left(\frac{t}{p}\right) \cdot w_t
$$
이다($n(t - 1) = (t - 1)n$). [[sum-of-powers-of-element-of-order-p|위수가 p인 원소의 거듭제곱의 합]]의 (2)를 $a = t - 1$에 쓰면, 위의 (1)에 의해 $w_1 = (p - 1) \cdot 1$이고 $2 \le t \le N$이면 $w_t = -1$이다.

$1 \le N$이므로 유한 합의 (2)의 둘째 문장으로 첫 항을 떼고, 기호의 (5)의 $\left(\frac{1}{p}\right) = 1$과 유한 합의 (3)을 쓰면
$$
\begin{aligned}
\mathfrak{g}_1 \mathfrak{g}_{-1}
&= 1 \cdot \bigl((p - 1) \cdot 1\bigr) \\
&\quad + \sum_{t=2}^{N} \left(\frac{t}{p}\right) \cdot (-1)
\end{aligned}
$$
이다. 가우스 합의 (1)의 (i)에 의해 둘째 줄의 합은 $s \cdot (-1)$이다. 여기서 $s = \sum_{t=2}^{N} \left(\frac{t}{p}\right)$는 덧셈군 $(\mathbb{Z}, +)$의 합이다. 기호의 (6)과 유한 합의 (2)에 의해 $0 = \sum_{t=1}^{N} \left(\frac{t}{p}\right) = \left(\frac{1}{p}\right) + s = 1 + s$이므로 $s = -1$이다. [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $(-1) \cdot (-1) = 1 \cdot \bigl(-(-1)\bigr) = 1$이다. 따라서 원소 항목의 (3)에 의해
$$
\begin{aligned}
\mathfrak{g}_1 \mathfrak{g}_{-1} &= (p - 1) \cdot 1 + 1 \cdot 1 \\
&= p \cdot 1
\end{aligned}
$$
이다.

**(3)** $e = \left(\frac{-1}{p}\right)$라 하자. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (2)에 의해 $e = (-1)^m$이고, 같은 항목의 (1)에 의해 $e$는 $1$이거나 $-1$이어서 $ee = 1$이다. 가우스 합의 (4)에 의해 $\mathfrak{g}_{-1} = e \cdot \mathfrak{g}_1$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)에 의해 $\mathfrak{g}_1^2 = \mathfrak{g}_1 \mathfrak{g}_1$이므로, [[ring-basic-properties|환의 기본 성질]]의 (5)에 의해
$$
p \cdot 1 = \mathfrak{g}_1 (e \cdot \mathfrak{g}_1) = e \cdot \mathfrak{g}_1^2
$$
이다. 양변의 $e$배를 취하면 가우스 합의 (1)의 (ii)와 정수배의 정의의 $1 \cdot x = x$에 의해
$$
\begin{aligned}
(ep) \cdot 1 &= e \cdot (p \cdot 1) \\
&= (ee) \cdot \mathfrak{g}_1^2 = \mathfrak{g}_1^2
\end{aligned}
$$
이고, $ep = (-1)^m p = p^*$이다.

$p \nmid a$이면 가우스 합의 (4)에 의해 $\mathfrak{g}_a = \varepsilon \cdot \mathfrak{g}_1$이고 $\varepsilon = \left(\frac{a}{p}\right)$는 기호의 (1)에 의해 $1$이거나 $-1$이다. 가우스 합의 (1)의 (ii)에 의해 $\mathfrak{g}_a^2 = (\varepsilon \cdot \mathfrak{g}_1)(\varepsilon \cdot \mathfrak{g}_1) = (\varepsilon\varepsilon) \cdot \mathfrak{g}_1^2 = \mathfrak{g}_1^2 = p^* \cdot 1$이다.

**(4)** 원소 항목의 (4)에 의해 $p \cdot 1 \ne 0$이다. (3)의 증명에서 $p^* \cdot 1 = e \cdot (p \cdot 1)$이고 $e = \pm 1$이다. $e = 1$이면 $p^* \cdot 1 = p \cdot 1 \ne 0$이다. $e = -1$이면 군의 거듭제곱의 (4)에 의해 $p^* \cdot 1 = -(p \cdot 1)$이고, 이것이 $0$이면 양변에 $p \cdot 1$을 더해 $0 = p \cdot 1$이 되어 어긋난다. 따라서 $p^* \cdot 1 \ne 0$이다.

$\mathfrak{g}_1 = 0$이면 환의 기본 성질의 (1)에 의해 $\mathfrak{g}_1^2 = 0 \cdot 0 = 0$이 되어 (3)과 $p^* \cdot 1 \ne 0$에 어긋난다. 따라서 $\mathfrak{g}_1 \ne 0$이다. $p \nmid a$이면 $\mathfrak{g}_a^2 = p^* \cdot 1 \ne 0$이므로 같은 까닭으로 $\mathfrak{g}_a \ne 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 29에서 p = 7의 가우스 합]
($29 = 2 \cdot 14 + 1 = 3 \cdot 9 + 2 = 4 \cdot 7 + 1 = 5 \cdot 5 + 4$이고 $6^2 > 29$이며, $7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $29$와 $7$은 소수입니다.) [[finite-integral-domain-is-a-field|유한 정역은 체]]의 (3)에 의해 $\mathbb{Z}_{29}$는 체입니다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (10)의 (ii)로 $\zeta = [7]$의 $1$제곱부터 $7$제곱을 계산하면
$$
\begin{gathered}
[7],\ [49] = [20],\ [140] = [24], \\
[168] = [23],\ [161] = [16], \\
[112] = [25],\ [175] = [1]
\end{gathered}
$$
입니다(각 단계에서 앞의 값에 $7$을 곱했습니다). $\zeta \ne [1]$이므로 [[order-of-an-element|원소의 위수]]의 (1), (2)에 의해 $\operatorname{ord}(\zeta) = 7$입니다.

$7 = 2 \cdot 3 + 1$이므로 이차잉여의 (6)의 (ii)에 의해 $1, \dots, 6$ 가운데 이차잉여는 $1^2$, $2^2$, $3^2 = 9$와 합동인 $1$, $4$, $2$이고, [[legendre-symbol|르장드르 기호]]의 (1)에 의해 기호는 $n = 1, \dots, 6$에서 차례로 $1, 1, -1, 1, -1, -1$입니다. [[integers-modulo-n|법 n의 정수]]의 (2), (4)로 계산하면
$$
\begin{aligned}
\mathfrak{g}_1 &= [7 + 20 - 24 + 23 - 16 - 25] \\
&= [-15] = [14]
\end{aligned}
$$
입니다. [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (2)의 (iii)에 의해 $\zeta^{-n} = \zeta^{7-n}$이므로 $\mathfrak{g}_{-1} = [25 + 16 - 23 + 24 - 20 - 7] = [15]$입니다. 그러면 $\mathfrak{g}_1 \mathfrak{g}_{-1} = [210] = [7] = 7 \cdot [1]$이고($210 = 7 \cdot 29 + 7$), $\mathfrak{g}_1^2 = [196] = [22] = [-7]$입니다($196 = 6 \cdot 29 + 22$). $m = 3$이므로 $p^* = -7$이고, (2)와 (3)이 맞습니다.
:::

:::counterexample[p = 7에서 제곱과 곱]
(2)와 (3)을 보고 $\mathfrak{g}_1^2$과 $\mathfrak{g}_1 \mathfrak{g}_{-1}$이 늘 같다고 여기면 틀립니다. 위 예시에서 $\mathfrak{g}_1 \mathfrak{g}_{-1} = [7]$이지만 $\mathfrak{g}_1^2 = [22]$이고, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[7] \ne [22]$입니다. $p = 7 = 4 \cdot 1 + 3$이어서 $\left(\frac{-1}{7}\right) = -1$이고 $\mathfrak{g}_{-1} = -\mathfrak{g}_1$이기 때문입니다. $m$이 짝수이면 $p^* = p$이므로 둘은 같습니다.
:::

:::counterexample[표수 3인 체에서 6으로 나누기]
출처의 증명은 $(p - 1) x = (p - 1) y$ 꼴의 등식에서 $p - 1$을 약분합니다. 이 항목의 체에서는 그렇게 할 수 없을 때가 있습니다. $p = 7$, $q = 3$이면 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (1)에 의해 표수가 $3$이고 위수가 $7$인 원소를 갖는 체가 있는데, 표수가 $3$인 체에서는 같은 항목의 (3)에 의해 $3 \mid 6$이므로 $6 \cdot 1 = 0$입니다. 예를 들어 표수가 $3$인 체 $\mathbb{Z}_3$([[characteristic-of-a-ring|환의 표수]]의 (4))에서 $6 \cdot [1] = [0] = 6 \cdot [0]$이지만 $[1] \ne [0]$입니다. 그래서 이 항목은 $p - 1$로 나누지 않는 길로 (2)를 보였고, 그 결론은 이런 체에서도 성립합니다.
:::

## 확인 질문

:::check[$p = 13$일 때 $\mathfrak{g}_1^2$과 $\mathfrak{g}_5^2$은 무엇인가?]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) $13 = 2 \cdot 6 + 1$이므로 $m = 6$이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)에 의해 $(-1)^6 = 1$이어서 $p^* = 13$입니다. (3)에 의해 $\mathfrak{g}_1^2 = 13 \cdot 1$이고, $13 \nmid 5$이므로 $\mathfrak{g}_5^2 = 13 \cdot 1$입니다.
:::

:::check[표수가 $11$이고 위수가 $3$인 원소 $\zeta$를 갖는 체 $F$에서 $p = 3$의 $\mathfrak{g}_1^2$은 어느 $k \cdot 1$ ($0 \le k \le 10$)인가?]
($11$과 $3$이 소수라는 것은 [[quadratic-residue|이차잉여]]의 (8)로 $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$과 $2^2 > 3$에서 나옵니다.) $3 = 2 \cdot 1 + 1$이므로 $m = 1$이고 $p^* = -3$입니다. (3)에 의해 $\mathfrak{g}_1^2 = (-3) \cdot 1$이고, $-3 \equiv 8 \pmod{11}$이므로 [[field-with-element-of-prime-order|위수가 소수인 원소를 갖는 유한체]]의 (3)에 의해 $\mathfrak{g}_1^2 = 8 \cdot 1$입니다.
:::
