---
title: 서로 다른 p진수체
title_en: Distinct p-adic Fields Are Not Isomorphic
aliases: [서로 다른 소수의 p진수체는 동형이 아니다, p진수체와 실수체, p진수체와 복소수체, "Q_p and Q_l are not isomorphic", p-adic fields are not isomorphic]
kind: theorem
field: field-theory
msc: ["11S05", "12F99"]
level: undergrad
summary: "소수 p 와 ℓ 이 다르면 p진수체와 ℓ진수체는 환으로서 동형이 아니고, 어느 p진수체도 실수체나 복소수체와 동형이 아니다. 더 강하게, 1 을 1 로 보내는 환 준동형이 한 체에서 다른 체로 아예 없는 경우를 밝힌다. 위상이나 절댓값을 쓰지 않는 대수의 명제이고, 어떤 정수가 어느 체에서 제곱인지를 견주어 증명한다."
requires: [prime-number, divisibility, euclids-lemma, greatest-common-divisor, chinese-remainder-theorem, ring, field, ring-homomorphism, p-adic-numbers, quadratic-residue, order-properties-of-reals, square-root-exists, complex-field, squares-in-p-adic-numbers, squares-in-2-adic-numbers]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises 의 둘째 묶음, 연습문제 12 (p.210); 14.2.2절 The Field of p-adic Numbers (p.151)"
    checked: original
    note: "출처는 서로 다른 소수 p, q 에서 ℚ_{pq} 가 ℚ_p × ℚ_q 와 동형임을 보이라고 하고, ℚ_{p²} 이 ℚ_p × ℚ_p 나 ℚ_p 와 동형인지 묻는다. p진수체들을 환으로서 견주는 물음이라는 점이 이 항목과 같고, 견주는 대상은 다르다. p.151 은 pq = 10 인 경우를 본문에서 적는다."
  - ref: judson-abstract-algebra
    loc: "16.7 Exercises, 연습문제 7과 8 (p.205)"
    checked: original
    note: "출처는 ℝ 이 ℂ 와 동형이 아님을 보이라고 한다. −1 이 ℂ 에서는 제곱이고 ℝ 에서는 아니라는 것으로 풀 수 있고, 이 항목의 증명도 제곱인 정수를 견준다. 같은 절의 연습문제 8 은 ℚ(√2) 와 ℚ(√3) 이 동형인지 묻는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$, $\ell$은 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 정수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\mathbb{C}$는 [[complex-field|복소수체]]이다. 환 준동형과 환으로서의 동형 $\cong$은 [[ring-homomorphism|환 준동형]]의 것이고, 그 정의는 $1$을 $1$로 보낼 것을 요구하지 않으므로 아래에서는 필요한 곳에 적는다. 환 준동형이 연속이라는 가정은 하지 않는다. 다음이 성립한다.

1. (정수와 제곱) $K$, $L$이 [[field|체]]이고 $\varphi : K \to L$이 $\varphi(1) = 1$인 환 준동형이라 하자. 모든 정수 $a$에 대하여 $\varphi(a \cdot 1) = a \cdot 1$이다. 따라서 정수 $a$에 대하여 $a \cdot 1 = y^2$인 $y \in K$가 있으면 $a \cdot 1 = w^2$인 $w \in L$이 있다.
2. (서로 다른 소수) $p \ne \ell$이면 $\varphi(1) = 1$인 환 준동형 $\varphi : \mathbb{Q}_p \to \mathbb{Q}_{\ell}$은 없다. 따라서 $\mathbb{Q}_p \not\cong \mathbb{Q}_{\ell}$이다.
3. (실수체) $\varphi(1) = 1$인 환 준동형 $\varphi : \mathbb{Q}_p \to \mathbb{R}$는 없고, $\psi(1) = 1$인 환 준동형 $\psi : \mathbb{R} \to \mathbb{Q}_p$도 없다. 따라서 $\mathbb{Q}_p \not\cong \mathbb{R}$이다.
4. (복소수체) $\psi(1) = 1$인 환 준동형 $\psi : \mathbb{C} \to \mathbb{Q}_p$는 없다. 따라서 $\mathbb{Q}_p \not\cong \mathbb{C}$이다.
:::

:::english
Let $p$ and $\ell$ be prime numbers. The field $\mathbb{Q}_p$ and the convention for reading integers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and $\mathbb{C}$ is the field of complex numbers. Ring homomorphisms and isomorphism of rings $\cong$ are those of the entry on ring homomorphisms; that definition does not require $1$ to be sent to $1$, so below this is stated where it is needed. Ring homomorphisms are not assumed to be continuous. The following hold.

1. (Integers and squares) Let $K$ and $L$ be fields and let $\varphi : K \to L$ be a ring homomorphism with $\varphi(1) = 1$. For every integer $a$ we have $\varphi(a \cdot 1) = a \cdot 1$. Hence, for an integer $a$, if there is $y \in K$ with $a \cdot 1 = y^2$, then there is $w \in L$ with $a \cdot 1 = w^2$.
2. (Distinct primes) If $p \ne \ell$, there is no ring homomorphism $\varphi : \mathbb{Q}_p \to \mathbb{Q}_{\ell}$ with $\varphi(1) = 1$. Hence $\mathbb{Q}_p \not\cong \mathbb{Q}_{\ell}$.
3. (The real numbers) There is no ring homomorphism $\varphi : \mathbb{Q}_p \to \mathbb{R}$ with $\varphi(1) = 1$, and there is no ring homomorphism $\psi : \mathbb{R} \to \mathbb{Q}_p$ with $\psi(1) = 1$. Hence $\mathbb{Q}_p \not\cong \mathbb{R}$.
4. (The complex numbers) There is no ring homomorphism $\psi : \mathbb{C} \to \mathbb{Q}_p$ with $\psi(1) = 1$. Hence $\mathbb{Q}_p \not\cong \mathbb{C}$.
:::

## 직관

$\mathbb{Q}_p$는 절댓값 $|\cdot|_p$로 만들었으므로 소수마다 다른 체처럼 보입니다. 그런데 절댓값과 위상을 잊고 덧셈과 곱셈만 남기면 여전히 다른 체일까요? 동형사상이 연속이라고 미리 정한 것이 아니므로 "수렴하는 수열이 다르다"는 말로는 답이 되지 않습니다.

덧셈과 곱셈만으로 말할 수 있는 성질이 필요하고, 여기서는 "정수 $a$가 제곱이다"를 씁니다. $1$을 $1$로 보내는 환 준동형은 정수를 움직이지 않고 제곱을 제곱으로 보냅니다. 그러므로 한 체에서는 제곱이고 다른 체에서는 제곱이 아닌 정수가 하나만 있으면 그 방향의 준동형은 없습니다.

어떤 정수가 $\mathbb{Q}_p$에서 제곱인지는 앞의 두 항목으로 판정할 수 있습니다. $\mathbb{Q}_p$에서 제곱이 되게 하는 일은 법 $p$나 법 $8$의 조건 하나로, $\mathbb{Q}_{\ell}$에서 제곱이 아니게 하는 일은 법 $\ell^2$의 조건 하나로 할 수 있어서, 중국인의 나머지 정리로 두 조건을 함께 맞춥니다. 실수체에서는 음의 정수를 쓰면 됩니다.

## 증명

:::idea
(2)에서는 $\mathbb{Q}_p$의 제곱이면서 $\ell$로 정확히 한 번 나누어떨어지는 정수를 찾습니다. (3)에서는 $\mathbb{Q}_p$의 제곱인 음의 정수와, $\mathbb{R}$의 제곱이지만 $\mathbb{Q}_p$의 제곱이 아닌 정수를 하나씩 찾습니다. (4)는 $\mathbb{R}$에서 $\mathbb{C}$로 가는 준동형을 이어 붙여 (3)으로 돌립니다.
:::

:::hint
$1 - 8p$는 모든 소수 $p$에서 $\mathbb{Q}_p$의 제곱입니다. $p = 2$이면 이 수는 $-15$입니다.
:::

:::proof
**(1)의 증명.** [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(a \cdot 1) = a \cdot \varphi(1) = a \cdot 1$이다. $a \cdot 1 = y^2$이면 $w = \varphi(y)$에 대하여 $w^2 = \varphi(y^2) = \varphi(a \cdot 1) = a \cdot 1$이다.

$\mathbb{Q}_p$에서 $a \cdot 1$은 정수 $a$를 읽은 것이고([[p-adic-numbers|p진수체]]의 (5)의 (ii)), $\mathbb{R}$에서 $a \cdot 1$은 실수 $a$이다. 이제 정수 $a$가 어떤 체의 제곱이라는 말은 $a \cdot 1$이 그 체의 원소의 제곱이라는 뜻으로 쓴다.

먼저 다음을 보인다.

(가) $q$를, $p$가 홀수이면 $q = p$, $p = 2$이면 $q = 8$로 정하자. 정수 $a$가 $a \equiv 1 \pmod{q}$이면 $a$는 $\mathbb{Q}_p$의 제곱이다. $p$가 홀수이면 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (ii)이고, $p = 2$이면 $a$는 홀수이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)이다.

(나) 정수 $a$가 $p \mid a$이고 $p^2 \nmid a$이면 $a$는 $\mathbb{Q}_p$의 제곱이 아니다. $p$가 홀수이면 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (ii)이다. $p = 2$이면 $a = 2b$이고 $b$는 홀수이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에서 $k = 1$인 경우이다.

**(2)의 증명.** $q$를 (가)의 것이라 하자. $\gcd(q, \ell^2) = 1$이다. 실제로 $p$가 홀수이면 $q = p$의 양의 약수는 $1$과 $p$뿐이고, $p \mid \ell^2$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid \ell$이 되어 $p = \ell$이므로 가정과 어긋난다. $p = 2$이면 $\ell$은 홀수이므로 $\ell^2$의 약수는 모두 홀수이고, $8$의 양의 약수 $1$, $2$, $4$, $8$ 가운데 홀수는 $1$뿐이다.

[[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해
$$
\begin{aligned}
a &\equiv 1 \pmod{q}, \\
a &\equiv \ell \pmod{\ell^2}
\end{aligned}
$$
인 정수 $a$가 있다. (가)에 의해 $a$는 $\mathbb{Q}_p$의 제곱이다. $a = \ell + \ell^2 m$인 정수 $m$이 있으므로 $\ell \mid a$이고, $\ell^2 \mid a$이면 $\ell^2 \mid \ell$이 되어 모순이므로 $\ell^2 \nmid a$이다. (나)를 $\ell$에 쓰면 $a$는 $\mathbb{Q}_{\ell}$의 제곱이 아니다. (1)에 의해 $\varphi(1) = 1$인 환 준동형 $\varphi : \mathbb{Q}_p \to \mathbb{Q}_{\ell}$은 없다.

환 동형사상 $\mathbb{Q}_p \to \mathbb{Q}_{\ell}$이 있다면 그것은 전사이므로 $1$을 $1$로 보낸다([[ring-homomorphism|환 준동형]]의 (5)). 그런 준동형은 없으므로 $\mathbb{Q}_p \not\cong \mathbb{Q}_{\ell}$이다.

**(3)의 증명.** $a = 1 - 8p$라 하자. $a \equiv 1 \pmod{p}$이고 $a \equiv 1 \pmod{8}$이므로 (가)에 의해 $a$는 $\mathbb{Q}_p$의 제곱이다. $p \ge 2$이므로 $a < 0$이고, 실수의 제곱은 $0$ 이상이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)) $a$는 $\mathbb{R}$의 제곱이 아니다. (1)에 의해 $\varphi(1) = 1$인 환 준동형 $\varphi : \mathbb{Q}_p \to \mathbb{R}$는 없다.

$p > 0$이므로 $p = \sqrt{p}\sqrt{p}$는 $\mathbb{R}$의 제곱이다([[square-root-exists|제곱근의 존재]]의 (1)). $p \mid p$이고 $p^2 \nmid p$이므로 (나)에 의해 $p$는 $\mathbb{Q}_p$의 제곱이 아니다. (1)에 의해 $\psi(1) = 1$인 환 준동형 $\psi : \mathbb{R} \to \mathbb{Q}_p$는 없다. 환 동형사상 $\mathbb{Q}_p \to \mathbb{R}$는 전사이므로 $1$을 $1$로 보낸다. 그런 준동형은 없으므로 $\mathbb{Q}_p \not\cong \mathbb{R}$이다.

**(4)의 증명.** [[complex-field|복소수체]]의 (2)의 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 $\iota(1) = 1$인 환 준동형이다. $\psi : \mathbb{C} \to \mathbb{Q}_p$가 $\psi(1) = 1$인 환 준동형이면 $\psi \circ \iota : \mathbb{R} \to \mathbb{Q}_p$는 $1$을 $1$로 보내는 환 준동형이고([[ring-homomorphism|환 준동형]]의 (6)의 (i)), 이것은 (3)과 어긋난다. $\mathbb{Q}_p \cong \mathbb{C}$이면 $\mathbb{C}$에서 $\mathbb{Q}_p$로의 환 동형사상도 있고(그 항목의 (6)의 (iv)) 그것은 전사라 $1$을 $1$로 보내므로, $\mathbb{Q}_p \not\cong \mathbb{C}$이다.
:::

## 예시와 반례

:::example[2진수체와 3진수체를 가르는 정수]
$57 = 7 \cdot 8 + 1$은 법 $8$로 $1$과 합동이므로 $\mathbb{Q}_2$의 제곱입니다. $57 = 3 \cdot 19$는 $3$으로 정확히 한 번 나누어떨어지므로 $\mathbb{Q}_3$의 제곱이 아닙니다. 그래서 $\mathbb{Q}_2$에서 $\mathbb{Q}_3$으로 가는, $1$을 $1$로 보내는 환 준동형은 없습니다. 반대 방향에는 $10$을 씁니다. $10 \equiv 1 \pmod{3}$이므로 $\mathbb{Q}_3$의 제곱이고, $10 = 2 \cdot 5$이므로 $\mathbb{Q}_2$의 제곱이 아닙니다.
:::

:::example[5진수체와 7진수체를 가르는 작은 정수]
중국인의 나머지 정리로 찾은 수보다 작은 수로 충분할 때도 있습니다. $-1$은 $\mathbb{Q}_5$의 제곱이고 $\mathbb{Q}_7$의 제곱이 아닙니다. $-1 \equiv 2^2 \pmod{5}$이고, 법 $7$의 $0$이 아닌 제곱 $1$, $2$, $4$에 $-1 \equiv 6$이 없기 때문입니다. $2$는 $\mathbb{Q}_7$의 제곱이고 $\mathbb{Q}_5$의 제곱이 아닙니다.
:::

:::counterexample[1 을 1 로 보내지 않는 환 준동형]
모든 $x \in \mathbb{Q}_p$를 $0$으로 보내는 함수는 $\mathbb{Q}_p$에서 $\mathbb{Q}_{\ell}$로도, $\mathbb{R}$로도 가는 환 준동형입니다. (2)와 (3)에서 $\varphi(1) = 1$이라는 조건을 빼면 거짓이 됩니다. 이 함수는 정수를 그대로 두지 않으므로 (1)도 쓸 수 없습니다.
:::

:::counterexample[유리수체에서 시작하는 준동형]
모든 소수 $p$에 대하여 $j_p(1) = 1$인 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$가 있습니다. 서로 동형이 아닌 두 체 사이에 $1$을 $1$로 보내는 준동형이 언제나 없는 것은 아닙니다. (1)에 비추어 보면, $\mathbb{Q}$의 제곱인 정수는 정수의 제곱뿐이라 어느 체에서나 제곱이고, 이 방법으로는 준동형을 막을 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 ℓ 로 나누어떨어지는 수를 쓰는 까닭은 무엇인가?]
$\ell$이 $2$인지 홀수인지 나누지 않고 같은 방법을 쓸 수 있기 때문입니다. $\ell$로 정확히 한 번 나누어떨어지는 정수는 어느 $\ell$에서나 $\mathbb{Q}_{\ell}$의 제곱이 아닙니다. $\ell$이 홀수이면 법 $\ell$의 [[quadratic-residue|이차비잉여]] $\varepsilon$에 대하여 $a \equiv \varepsilon \pmod{\ell}$인 $a$를 써도 됩니다.
:::

:::check[−7 로 2진수체와 실수체를 견주면 무엇을 알 수 있는가?]
$-7 \equiv 1 \pmod{8}$이므로 $-7$은 $\mathbb{Q}_2$의 제곱이고, 음수이므로 $\mathbb{R}$의 제곱이 아닙니다. (1)에 의해 $\mathbb{Q}_2$에서 $\mathbb{R}$로 가는, $1$을 $1$로 보내는 환 준동형은 없습니다. (3)의 증명에 나오는 $-15$ 대신 쓸 수 있는 수입니다.
:::
