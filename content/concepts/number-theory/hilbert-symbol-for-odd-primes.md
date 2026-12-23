---
title: 홀수인 소수의 힐베르트 기호
title_en: Hilbert Symbol for Odd Primes
aliases: [홀수인 p 의 힐베르트 기호 공식, "p 가 홀수일 때 (a, b)_p 의 계산", formula for the Hilbert symbol at odd primes, tame Hilbert symbol]
kind: theorem
field: number-theory
msc: ["11E08", "11S99", "11A15"]
level: undergrad
summary: p 가 홀수인 소수일 때 p진수체의 힐베르트 기호를 p 의 지수와 르장드르 기호로 계산하는 공식을 증명한다. 두 수가 모두 p진 정수환의 가역원이면 값은 1 이고, p 와 가역원의 기호는 그 가역원이 법 p 로 제곱인지를 말한다. 따라서 0 이 아닌 두 유리수의 기호가 −1 인 홀수인 소수는 두 수 가운데 하나에 0 이 아닌 지수로 들어 있는 소수뿐이다.
requires: [prime-number, congruence-modulo-n, integers-modulo-n, field, ring-homomorphism, group-homomorphism, power-in-a-group, quadratic-residue, squares-in-a-finite-field, legendre-symbol, legendre-symbol-of-minus-one, exponent-of-a-prime-in-a-rational-number, p-adic-numbers, p-adic-integers, squares-in-p-adic-numbers, ternary-form-with-unit-coefficients, hilbert-symbol]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Local Properties, Theorem 과 그 증명, blueprint/src/hilbert_symbol.tex:171–201; Lemma, 143–161"
    checked: original
    note: "출처의 증명도 지수의 짝홀에 따라 세 경우로 나누고, 두 지수가 모두 1 인 경우를 (pu, pv) = (pu, −uv) 로 줄인다. 이 항목은 같은 길을 따른다. 출처의 177줄에 적힌 공식에는 두 르장드르 기호의 지수가 없다. 같은 파일의 301–304줄에서는 지수 v_b 와 v_a 가 붙은 꼴로 쓰며, (2)가 그 꼴이다. 출처는 두 수가 가역원인 경우를 셰발레–워닝 정리와 여러 변수의 헨젤 보조정리로 보이고, 이 항목은 이 사이트의 가역원 계수 세 변수 대각형을 인용한다. 부호 (−1)^{(p−1)/2} 대신 λ_p(−1) 로 적었다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, (a, b)_p 의 식과 성질 3–5, p.10"
    checked: original
    note: "(2)와 같은 공식을 증명 없이 적고 다른 책을 가리킨다. 성질 3, 4, 5 가 차례로 (3)의 (i), (ii)의 k = 1 인 경우, (iii)이다. 출처의 Example 14 는 이 성질들로 (21, 33)₃ 을 계산한다. 예시 '지수가 둘 다 홀수인 경우' 와 확인 질문 '$x^2 + 7y^2 = 3z^2$은 $\\mathbb{Q}_7$에서 풀리는가? $\\mathbb{Q}_3$에서는 어떤가?' 는 수가 다른 같은 종류의 계산이다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hilbertSym_padicInt_units, HasseMinkowski/HilbertSymbol/Padic.lean:170; hilbertSym_padic_odd_case10, 같은 파일:420; hilbertSym_padic_odd_case11, 같은 파일:533; hilbertSym_padic_odd_case11_units, 같은 파일:624; hilbertSym_padic_odd_eq, 같은 파일:861; HilbertSymbol/Two.lean 의 머리말, 26–27"
    checked: original
    note: "(3)의 (i), (ii)의 k = 1 인 경우, (iii), 그리고 (2)의 형식 증명이다. 지수의 짝홀로 세 경우로 나누는 것은 같고, 가역원 둘의 경우는 법 p 의 해를 제곱근의 들어올림으로 옮긴다. 두 지수가 모두 1 인 경우는 (pu, −uv) 로 줄이지 않고 해를 법 p 로 줄여 따로 보인다. Two.lean 의 머리말은 두 가역원의 기호가 1 이라는 것이 p = 2 에서 거짓이라며 (3, 3)₂ = −1 을 든다. 반례 'p 가 2 일 때의 가역원 −1 과 −1' 과 같은 사실이고 수가 다르다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, Lemma 2.2, p.3"
    checked: original
    note: "(3)의 (i)과, (ii)의 k = 1 인 경우를 정수에 대하여 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$p$는 홀수인 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$, $p$진수에서 $p$의 지수, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, 가역원의 군 $\widehat{\mathbb{Z}}_p^{\times}$과 $\operatorname{red}_1$은 [[p-adic-integers|p진 정수환]]의 것이다. $(a, b)_p$는 [[hilbert-symbol|힐베르트 기호]]이다.

**부호 $\lambda_p$.** $u \in \widehat{\mathbb{Z}}_p^{\times}$에 대하여
$$
\lambda_p(u) = s_{\mathbb{Z}_p}(\operatorname{red}_1(u))
$$
로 쓴다. 오른쪽은 체 $\mathbb{Z}_p$에서의 [[squares-in-a-finite-field|제곱 판정값]]이다. 곧 $\operatorname{red}_1(u)$가 $\mathbb{Z}_p$에서 제곱인 원소이면 $1$, 아니면 $-1$이다. $\operatorname{red}_1(u) \ne [0]$이므로 값은 $0$이 되지 않는다.

$k$, $l$은 정수이고(음수이거나 $0$이어도 된다) $u, v \in \widehat{\mathbb{Z}}_p^{\times}$이라 하자. $1$과 $-1$의 정수 제곱은 군 $\{1, -1\}$에서의 [[power-in-a-group|거듭제곱]]이고, 지수의 짝홀에만 달려 있다. 다음이 성립한다.

1. ($\lambda_p$의 성질)
   - (i) $\lambda_p(uv) = \lambda_p(u)\lambda_p(v)$이다.
   - (ii) $\lambda_p(u) = 1$인 것은 정확히 $u$가 $\mathbb{Q}_p$의 제곱일 때이다.
   - (iii) $n$이 $p \nmid n$인 정수이면 $\lambda_p(n)$은 [[legendre-symbol|르장드르 기호]] $\left(\frac{n}{p}\right)$이다. $m$, $n$이 둘 다 $p$로 나누어떨어지지 않는 정수이면 $\lambda_p(m/n) = \left(\frac{mn}{p}\right)$이다.
2. (공식)
   $$
   \begin{aligned}
   &(p^k u,\ p^l v)_p \\
   &\quad = \lambda_p(-1)^{kl}\,\lambda_p(u)^{l}\,\lambda_p(v)^{k}
   \end{aligned}
   $$
   이다.
3. (특별한 경우)
   - (i) $(u, v)_p = 1$이다.
   - (ii) $(p^k u, v)_p = \lambda_p(v)^k$이다. 특히 $(p, v)_p = \lambda_p(v)$이다.
   - (iii) $(p, p)_p = \lambda_p(-1)$이다. 이 값은 $p \equiv 1 \pmod 4$이면 $1$, $p \equiv 3 \pmod 4$이면 $-1$이다.
4. (유리수) $a$, $b$가 $0$이 아닌 유리수이고 두 유리수에서 $p$의 지수가 모두 $0$이면 $(a, b)_p = 1$이다. 따라서 $(a, b)_p = -1$이면 $a$나 $b$에서 $p$의 지수가 $0$이 아니다.

$\mathbb{Q}_p$의 $0$이 아닌 원소는 $p^k u$ 꼴로 하나로 적히므로([[p-adic-integers|p진 정수환]]의 (2)의 (ii)), (2)는 모든 $a, b \in \mathbb{Q}_p^{\times}$의 힐베르트 기호를 정한다.
:::

:::english
Let $p$ be an odd prime number. The field $\mathbb{Q}_p$, the exponent of $p$ in a $p$-adic number, and the convention for reading rational numbers in $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers; the group of units $\widehat{\mathbb{Z}}_p^{\times}$ and the map $\operatorname{red}_1$ are those of the entry on $p$-adic integers. The symbol $(a, b)_p$ is the Hilbert symbol.

**The sign $\lambda_p$.** For $u \in \widehat{\mathbb{Z}}_p^{\times}$ write $\lambda_p(u) = s_{\mathbb{Z}_p}(\operatorname{red}_1(u))$: it is $1$ if $\operatorname{red}_1(u)$ is a square in the field $\mathbb{Z}_p$ and $-1$ otherwise.

Let $k$ and $l$ be integers, possibly negative or zero, and let $u, v \in \widehat{\mathbb{Z}}_p^{\times}$. Powers of $1$ and $-1$ are taken in the group $\{1, -1\}$ and depend only on the parity of the exponent. The following hold.

1. (Properties of $\lambda_p$)
   - (i) $\lambda_p(uv) = \lambda_p(u)\lambda_p(v)$.
   - (ii) $\lambda_p(u) = 1$ exactly when $u$ is a square in $\mathbb{Q}_p$.
   - (iii) If $n$ is an integer with $p \nmid n$, then $\lambda_p(n)$ is the Legendre symbol $\left(\frac{n}{p}\right)$. If neither of the integers $m$, $n$ is divisible by $p$, then $\lambda_p(m/n) = \left(\frac{mn}{p}\right)$.
2. (Formula) $(p^k u, p^l v)_p = \lambda_p(-1)^{kl}\,\lambda_p(u)^l\,\lambda_p(v)^k$.
3. (Special cases)
   - (i) $(u, v)_p = 1$.
   - (ii) $(p^k u, v)_p = \lambda_p(v)^k$. In particular $(p, v)_p = \lambda_p(v)$.
   - (iii) $(p, p)_p = \lambda_p(-1)$, which is $1$ if $p \equiv 1 \pmod 4$ and $-1$ if $p \equiv 3 \pmod 4$.
4. (Rational numbers) If $a$ and $b$ are nonzero rational numbers and the exponent of $p$ is $0$ in both, then $(a, b)_p = 1$. Hence if $(a, b)_p = -1$, then the exponent of $p$ in $a$ or in $b$ is not $0$.

Every nonzero element of $\mathbb{Q}_p$ is written in the form $p^k u$ in exactly one way, so (2) determines the Hilbert symbol of all $a, b \in \mathbb{Q}_p^{\times}$.
:::

## 직관

$\mathbb{Q}_p$의 $0$이 아닌 수는 $p$의 거듭제곱과 가역원의 곱입니다. 기호는 제곱을 곱해도 바뀌지 않으므로 지수는 짝홀만 중요합니다. 그래서 따질 것은 세 가지뿐입니다. 두 수가 모두 가역원일 때, 하나에만 $p$가 한 번 들어 있을 때, 둘 다에 $p$가 한 번씩 들어 있을 때입니다.

두 수가 모두 가역원이면 방정식은 언제나 풀립니다. $p$가 하나에만 들어 있으면 달라집니다. $px^2 + vy^2 = z^2$을 법 $p$로 보면 첫 항이 사라지고 $vy^2 \equiv z^2$만 남습니다. 그래서 $v$가 법 $p$로 제곱이어야 하고, 그것으로 충분합니다. $p$가 둘 다에 들어 있는 경우는 새로 풀지 않습니다. [[hilbert-symbol|힐베르트 기호]]의 (5)로 $pv$를 $-p^2uv$로 바꾸면 $p$가 짝수 번 들어 있게 되어 앞의 경우로 돌아갑니다. 공식에 $-1$이 나오는 것은 이 바꿈의 부호 때문입니다.

(4)는 유리수 두 개의 기호가 실제로 문제 되는 소수가 몇 개 안 된다는 말입니다. 홀수인 소수 가운데에서는 두 수의 분자나 분모에 나오는 소수만 보면 됩니다.

## 증명

:::idea
제곱을 곱해 지수를 $0$이나 $1$로 줄인다. 두 가역원의 기호는 가역원을 계수로 갖는 세 변수 대각형에서 $1$이다. $p$와 가역원의 기호는 해를 $p$진 정수로 맞추고 법 $p$로 줄여 읽는다. 남은 경우는 $(a, b)_p = (a, -ab)_p$로 앞의 경우로 옮긴다.
:::

:::hint
$(0, 0, 0)$이 아닌 해에 $p$의 거듭제곱을 곱하면 세 수가 모두 $p$진 정수이고 하나 이상이 가역원이게 할 수 있습니다.
:::

:::hint
$pX^2 + vY^2 = Z^2$의 그런 해에서 $Y$가 $p$로 나누어떨어지면 $Z$도, 그다음에 $X$도 $p$로 나누어떨어집니다.
:::

:::proof
"기호의 ($n$)"은 [[hilbert-symbol|힐베르트 기호]]의 번호이고 "정수환의 ($n$)"은 [[p-adic-integers|p진 정수환]]의 번호이다. $\{1, -1\}$은 정수환 $\mathbb{Z}$의 가역원의 군 $\mathbb{Z}^{\times}$이고([[field|가역원과 체]]의 (2)의 (i)), $1^2 = (-1)^2 = 1$이므로 이 군에서의 정수 제곱은 지수의 짝홀에만 달려 있다.

**(1)의 증명.** (i) $\operatorname{red}_1$은 [[ring-homomorphism|환 준동형]]이고(정수환의 (5)의 (ii)) 제곱 판정값은 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (3)에 의해 곱셈적이다. (ii) [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (i)에서 $k = 0$인 경우이다. (iii) $\operatorname{red}_1(n) = [n]$이므로 첫째 문장은 유한체의 제곱인 원소의 (6)이다. $m$, $n$이 $p$로 나누어떨어지지 않으면 $m$, $n$은 $\widehat{\mathbb{Z}}_p$의 가역원이고(정수환의 (2)의 (iv)) $m/n = mn \cdot (n^{-1})^2$이므로, (i)과 $\lambda_p(n^{-1})^2 = 1$에 의해 $\lambda_p(m/n) = \lambda_p(mn) = \left(\frac{mn}{p}\right)$이다.

**(3)의 (i)의 증명.** $u$, $v$, $-1$은 $\widehat{\mathbb{Z}}_p$의 가역원이므로 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 $ux^2 + vy^2 - 1 = 0$인 $x, y \in \widehat{\mathbb{Z}}_p$가 있다. $(x, y, 1)$은 $ux^2 + vy^2 = z^2$의 $(0, 0, 0)$이 아닌 해이다.

**$(p, v)_p = \lambda_p(v)$의 증명.** $\lambda_p(v) = 1$이면 (1)의 (ii)에 의해 $v$는 제곱이고, 기호의 (2)의 (i)과 (1)에 의해 $(p, v)_p = 1$이다.

거꾸로 $(p, v)_p = 1$이라 하고 $(X, Y, Z) \ne (0, 0, 0)$이 $pX^2 + vY^2 = Z^2$을 만족한다고 하자. $X$, $Y$, $Z$ 가운데 $0$이 아닌 것에서 $p$의 지수를 보고 그 가장 작은 값을 $m$이라 하자. 세 수에 $p^{-m}$을 곱해도 등식은 그대로이고, 곱한 뒤에는 $0$이 아닌 것의 지수가 모두 $0$ 이상이며 하나 이상이 $0$이다. 따라서 정수환의 (2)의 (i), (ii)에 의해 처음부터 $X, Y, Z \in \widehat{\mathbb{Z}}_p$이고 적어도 하나가 가역원이라 해도 된다.

$Y$가 가역원임을 보인다. $Y$가 가역원이 아니면 $Y \in p\widehat{\mathbb{Z}}_p$이고 $Z^2 = pX^2 + vY^2 \in p\widehat{\mathbb{Z}}_p$이다. 가역원의 제곱은 가역원이므로 $Z$도 가역원이 아니고, $Z \in p\widehat{\mathbb{Z}}_p$이다. 그러면 $pX^2 = Z^2 - vY^2 \in p^2\widehat{\mathbb{Z}}_p$이므로 $X^2 \in p\widehat{\mathbb{Z}}_p$이고 $X$도 가역원이 아니다. 이것은 셋 가운데 하나가 가역원이라는 것과 어긋난다.

이제 등식에 $\operatorname{red}_1$을 쓰면 $\operatorname{red}_1(p) = [0]$이므로 $\operatorname{red}_1(v)\operatorname{red}_1(Y)^2 = \operatorname{red}_1(Z)^2$이다. $\operatorname{red}_1(Y) \ne [0]$이므로 $\operatorname{red}_1(v)$는 $\operatorname{red}_1(Z)\operatorname{red}_1(Y)^{-1}$의 제곱이고, $\lambda_p(v) = 1$이다.

두 기호의 값은 $1$이나 $-1$이고 하나가 $1$인 것과 다른 하나가 $1$인 것이 같은 말이므로 $(p, v)_p = \lambda_p(v)$이다.

**(2)의 증명.** $k$를 짝수만큼 바꾸면 $p^k u$에는 $0$이 아닌 제곱이 곱해지므로 기호의 (1)에 의해 왼쪽이 바뀌지 않는다. $l$도 마찬가지이다. 오른쪽도 $k$, $l$의 짝홀에만 달려 있다. 따라서 $k, l \in \{0, 1\}$인 경우만 보이면 된다.

*$k = l = 0$.* 오른쪽은 $1$이고, 왼쪽은 (3)의 (i)에 의해 $1$이다.

*$k = 1$, $l = 0$.* 오른쪽은 $\lambda_p(v)$이다. (3)의 (i)에 의해 $(v, u)_p = 1$이므로 기호의 (1)과 (4)에서
$$
\begin{aligned}
(pu, v)_p &= (v, up)_p = (v, p)_p \\
&= (p, v)_p = \lambda_p(v)
\end{aligned}
$$
이다.

*$k = 0$, $l = 1$.* 오른쪽은 $\lambda_p(u)$이고, 기호의 (1)과 앞의 경우에 의해 $(u, pv)_p = (pv, u)_p = \lambda_p(u)$이다.

*$k = l = 1$.* 기호의 (5)와 (1)에 의해
$$
\begin{aligned}
(pu, pv)_p &= (pu, -p^2uv)_p \\
&= (pu, -uv)_p
\end{aligned}
$$
이다. $-uv$는 가역원이므로 $k = 1$, $l = 0$인 경우에 의해 이 값은 $\lambda_p(-uv) = \lambda_p(-1)\lambda_p(u)\lambda_p(v)$이고, 이것이 오른쪽이다.

**(3)의 (ii), (iii)의 증명.** (2)에서 $l = 0$으로 두면 (ii)이고, $k = l = 1$, $u = v = 1$로 두면 $\lambda_p(1) = 1$이므로 $(p, p)_p = \lambda_p(-1)$이다. $\lambda_p(-1) = \left(\frac{-1}{p}\right)$의 값은 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)이다.

**(4)의 증명.** [[p-adic-numbers|p진수체]]의 (5)의 (iii)에 의해 $0$이 아닌 유리수를 $\mathbb{Q}_p$에서 읽어도 $p$의 지수는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]와 같다. 지수가 $0$인 $a$, $b$는 $\widehat{\mathbb{Z}}_p$의 가역원이므로(정수환의 (2)의 (ii)) (3)의 (i)에 의해 $(a, b)_p = 1$이다. 둘째 문장은 첫째 문장의 대우이다.
:::

## 예시와 반례

:::example[지수가 하나만 0 이 아닌 경우]
$(5, 3)_5 = \left(\frac{3}{5}\right)$입니다. 법 $5$의 $0$이 아닌 제곱은 $1$과 $4$뿐이므로 값은 $-1$이고, $5x^2 + 3y^2 = z^2$은 $\mathbb{Q}_5$에서 $(0, 0, 0)$이 아닌 해를 갖지 않습니다. 같은 까닭으로 $(5, 4)_5 = 1$이고, $5 \cdot 1^2 + 4 \cdot 1^2 = 3^2$입니다.
:::

:::example[지수가 음수인 경우]
$\dfrac{1}{7} = 7^{-1}$이므로 (3)의 (ii)에서 $k = -1$입니다. 법 $7$의 $0$이 아닌 제곱은 $1$, $2$, $4$이므로 $\lambda_7(3) = -1$이고
$$
\Bigl(\frac{1}{7}, 3\Bigr)_7 = (-1)^{-1} = -1
$$
입니다. $\dfrac{1}{7} = 7 \cdot \bigl(\frac{1}{7}\bigr)^2$이므로 $(7, 3)_7$과 같은 값입니다.
:::

:::example[지수가 둘 다 홀수인 경우]
$(6, 15)_3$을 구합시다. $6 = 3 \cdot 2$이고 $15 = 3 \cdot 5$이므로 $k = l = 1$, $u = 2$, $v = 5$입니다. $-1$, $2$, $5$는 모두 법 $3$으로 $2$와 합동이고 $2$는 법 $3$의 제곱이 아니므로, 세 부호가 모두 $-1$이고 $(6, 15)_3 = (-1)(-1)(-1) = -1$입니다.
:::

:::counterexample[p 가 2 일 때의 가역원 −1 과 −1]
$p = 2$에서는 (3)의 (i)과 같은 말이 거짓입니다. $-1$은 $\widehat{\mathbb{Z}}_2$의 가역원이지만, $-x^2 - y^2 = z^2$은 $x^2 + y^2 + z^2 = 0$이고 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (3)에 의해 $\mathbb{Q}_2$에서 해가 $(0, 0, 0)$뿐입니다. 그래서 $(-1, -1)_2 = -1$입니다.
:::

:::counterexample[지수가 0 이 아닌데 값이 1 인 기호]
(4)의 둘째 문장의 역은 참이 아닙니다. $5$에서 $5$의 지수는 $1$이지만 $\left(\frac{-1}{5}\right) = 1$이므로 $(5, 5)_5 = 1$입니다. $5 \cdot 1^2 + 5 \cdot 2^2 = 5^2$이 해를 보여 줍니다.
:::

## 확인 질문

:::check[$x^2 + 7y^2 = 3z^2$은 $\mathbb{Q}_7$에서 풀리는가? $\mathbb{Q}_3$에서는 어떤가?]
$x^2 = 3z^2 - 7y^2$으로 옮기면 $(3, -7)_p = 1$인지를 묻는 것입니다. $p = 7$이면 $-7 = 7 \cdot (-1)$이므로 (2)에 의해 $(3, -7)_7 = \lambda_7(3) = -1$이고 풀리지 않습니다. $p = 3$이면 $(3, -7)_3 = \lambda_3(-7)$이고 $-7 \equiv 2 \pmod 3$은 제곱이 아니므로 역시 풀리지 않습니다.
:::

:::check[$(p, v)_p$의 증명에서 $v$가 가역원이 아니면 어디가 깨지는가?]
$Y$가 가역원임을 보인 뒤 법 $p$로 줄여 얻는 등식은 $\operatorname{red}_1(v) = [0]$이면 $\operatorname{red}_1(Z) = [0]$만 말해 주고 $v$에 대해서는 아무것도 말해 주지 않습니다. $\lambda_p(v)$도 정의되지 않습니다. 그래서 $v$에 $p$가 들어 있는 경우는 $(a, b)_p = (a, -ab)_p$로 먼저 옮깁니다.
:::
