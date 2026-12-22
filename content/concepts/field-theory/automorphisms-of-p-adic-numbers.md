---
title: p진수체의 자기동형
title_en: Automorphisms of the p-adic Numbers
aliases: [p진수체의 자기동형은 항등뿐, p진 정수를 제곱으로 알아보기, automorphisms of Q_p, the only automorphism of Q_p is the identity]
kind: theorem
field: field-theory
msc: ["11S05", "12F10"]
level: undergrad
summary: "p진수체에서 자기 자신으로 가는 환 준동형 가운데 1 을 1 로 보내는 것은 항등함수뿐이다. 연속을 가정하지 않는다. p진 정수라는 성질을 '어떤 식이 제곱이다'라는 대수의 말로 바꾸어, 준동형이 p진 정수를 p진 정수로 보낸다는 것을 보이고 유리수로 어림해 결론을 얻는다."
requires: [prime-number, ring-homomorphism, inverse-function, p-adic-numbers, p-adic-integers, completeness-of-p-adic-numbers, non-archimedean-absolute-value, squares-in-p-adic-numbers, squares-in-2-adic-numbers, square-root-exists, order-properties-of-reals, rationals-are-dense, complex-conjugate]
proof: full
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.11, 첫째와 둘째 문단"
    checked: original
    note: "출처는 절댓값이 1 인 p진수가 제곱인지를 법 p(p = 2 이면 법 8)로 판정하는 방법을 적는다. (1)의 증명이 쓰는 도구이다. 출처의 이 부분은 자기동형을 다루지 않는다."
  - ref: judson-abstract-algebra
    loc: "23.1 Field Automorphisms, Proposition 23.1 (p.293), Example 23.3 (p.294); 23.5 Exercises, 연습문제 15 (p.309)"
    checked: original
    note: "출처는 체의 자기동형 전체가 합성에 대하여 군을 이룬다는 것을 보이고, 켤레복소수를 취하는 함수가 ℂ 의 자기동형이라는 것을 예로 든다. 예시 '복소수체의 항등이 아닌 자기동형'과 겹친다. 연습문제 15 는 실수체의 자기동형이 양수를 양수로 보낸다는 것을 묻는다. 예시 '실수체에서 자기 자신으로 가는 준동형'의 첫 단계와 같은 사실이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$와 $p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. 환 준동형과 환 동형사상은 [[ring-homomorphism|환 준동형]]의 것이다. $\mathbb{Q}_p$에서 $\mathbb{Q}_p$로의 환 동형사상을 **$\mathbb{Q}_p$의 자기동형**(automorphism)이라 한다. 다음이 성립한다.

1. (제곱으로 $p$진 정수를 알아보기) $x \in \mathbb{Q}_p$라 하자.
   - (i) $p$가 홀수이면, $x \in \widehat{\mathbb{Z}}_p$인 것은 정확히 $1 + px^2 = y^2$인 $y \in \mathbb{Q}_p$가 있을 때이다.
   - (ii) $p = 2$이면, $x \in \widehat{\mathbb{Z}}_2$인 것은 정확히 $1 + 8x^2 = y^2$인 $y \in \mathbb{Q}_2$가 있을 때이다.
2. (준동형은 항등뿐) $\varphi : \mathbb{Q}_p \to \mathbb{Q}_p$가 $\varphi(1) = 1$인 환 준동형이면, 모든 $x \in \mathbb{Q}_p$에서 $\varphi(x) = x$이다. $\varphi$가 연속이거나 전사라는 가정은 하지 않는다.
3. (자기동형) $\mathbb{Q}_p$의 자기동형은 [[inverse-function|항등함수]]뿐이다.
:::

:::english
Let $p$ be a prime number. The field $\mathbb{Q}_p$ and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and $\widehat{\mathbb{Z}}_p$ and $p^n\widehat{\mathbb{Z}}_p$ are those of the entry on $p$-adic integers. Ring homomorphisms and ring isomorphisms are those of the entry on ring homomorphisms. A ring isomorphism from $\mathbb{Q}_p$ to $\mathbb{Q}_p$ is called an **automorphism of $\mathbb{Q}_p$**. The following hold.

1. (Recognizing $p$-adic integers by squares) Let $x \in \mathbb{Q}_p$.
   - (i) If $p$ is odd, then $x \in \widehat{\mathbb{Z}}_p$ if and only if there is $y \in \mathbb{Q}_p$ with $1 + px^2 = y^2$.
   - (ii) If $p = 2$, then $x \in \widehat{\mathbb{Z}}_2$ if and only if there is $y \in \mathbb{Q}_2$ with $1 + 8x^2 = y^2$.
2. (The only homomorphism is the identity) If $\varphi : \mathbb{Q}_p \to \mathbb{Q}_p$ is a ring homomorphism with $\varphi(1) = 1$, then $\varphi(x) = x$ for every $x \in \mathbb{Q}_p$. The function $\varphi$ is not assumed to be continuous or surjective.
3. (Automorphisms) The only automorphism of $\mathbb{Q}_p$ is the identity function.
:::

## 직관

$1$을 $1$로 보내는 환 준동형은 유리수를 움직이지 않습니다. 유리수는 $\mathbb{Q}_p$에서 조밀하므로, 준동형이 연속이라면 나머지 원소도 움직일 수 없습니다. 문제는 연속이라고 가정하지 않았다는 데 있습니다. 덧셈과 곱셈만 지키는 함수가 가까운 두 수를 멀리 떼어 놓지 않는다는 보장이 있을까요?

(1)이 그 보장을 줍니다. $x$가 $p$진 정수라는 것은 $|x|_p \le 1$이라는 크기에 관한 말이지만, $p$가 홀수이면 "$1 + px^2$이 제곱이다"라는 덧셈과 곱셈만의 말로 바꿀 수 있습니다. 준동형은 제곱을 제곱으로 보내므로 $p$진 정수를 $p$진 정수로 보내고, $p^n$의 배수를 $p^n$의 배수로 보냅니다. 크기에 관해 아무것도 가정하지 않은 함수가 작은 수를 작은 수로 보내게 되는 것입니다.

$1 + px^2$을 고른 까닭은 두 경우가 뚜렷이 갈리기 때문입니다. $x$가 $p$진 정수이면 $px^2$이 작아서 이 수는 $1$에 가깝고, 그래서 제곱입니다. $x$가 $p$진 정수가 아니면 $px^2$의 절댓값이 $1$보다 큰데, 그 지수가 홀수라 제곱이 될 수 없습니다. $p = 2$이면 $1$에 더 가까워야 제곱이므로 $8$을 곱합니다.

실수체에서도 같은 생각을 할 수 있습니다. 실수에서는 "$0$ 이상이다"가 "제곱이다"와 같은 말이므로 준동형이 순서를 지킵니다. 아래 예시에서 봅니다.

## 증명

:::idea
(1)은 $x$에서 $p$의 지수를 써서 $1 + px^2$의 지수를 계산하고 제곱의 판정을 씁니다. (2)는 $x$를 유리수 $r$로 $p^n$의 배수만큼의 오차로 어림한 다음, $\varphi(x) - x = \varphi(x - r) - (x - r)$로 써서 모든 $n$에서 $p^n$의 배수임을 보입니다.
:::

:::hint
$x \notin \widehat{\mathbb{Z}}_p$이면 $x = p^{-m}u$, $m \ge 1$입니다. 이때 $px^2$에서 $p$의 지수는 $1 - 2m$입니다.
:::

:::proof
**(1)의 증명.** $x \notin \widehat{\mathbb{Z}}_p$이면 $x = p^{-m}u$인 자연수 $m$과 $u \in \widehat{\mathbb{Z}}_p^{\times}$가 있다([[p-adic-integers|p진 정수환]]의 (2)의 (ii)).

(i) $x \in \widehat{\mathbb{Z}}_p$이면 $1 + px^2 \in \widehat{\mathbb{Z}}_p$이고 $1 + px^2 \equiv 1 \pmod{p}$이므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (ii)에 의해 제곱이다. $x = p^{-m}u$, $m \ge 1$이면 $px^2 = p^{1-2m}u^2$이고 $|px^2|_p = p^{2m-1} > 1$이다. 따라서 $|1 + px^2|_p = p^{2m-1}$이고([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)), $1 + px^2$에서 $p$의 지수는 홀수 $1 - 2m$이다([[p-adic-numbers|p진수체]]의 (2)의 (ii)). [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (1)의 (i)에 의해 $1 + px^2$은 제곱이 아니다.

(ii) $x \in \widehat{\mathbb{Z}}_2$이면 $1 + 8x^2$은 $\widehat{\mathbb{Z}}_2$의 원소이고 법 $8$로 $1$과 합동이므로 가역원이고, [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)에 의해 제곱이다. $x = 2^{-m}u$, $m \ge 1$이라 하자. $8x^2 = 2^{3-2m}u^2$이다. $m = 1$이면 $1 + 8x^2 = 1 + 2u^2$이다. $u^2$은 가역원이고 제곱이므로 같은 진술에 의해 $u^2 \equiv 1 \pmod{8}$이고, $1 + 2u^2 \equiv 3 \pmod{8}$이다. 이것은 가역원이고 법 $8$로 $1$과 합동이 아니므로 제곱이 아니다. $m \ge 2$이면 $|8x^2|_2 = 2^{2m-3} > 1$이므로 $|1 + 8x^2|_2 = 2^{2m-3}$이고, $1 + 8x^2$에서 $2$의 지수는 홀수 $3 - 2m$이므로 제곱이 아니다.

**(2)의 증명.** $c$를, $p$가 홀수이면 $c = p$, $p = 2$이면 $c = 8$로 정하자. $\varphi(1) = 1$이므로 모든 정수 $a$에서 $\varphi(a) = a$이다([[ring-homomorphism|환 준동형]]의 (1)). $b$가 $0$이 아닌 정수이면 $b\,\varphi(a/b) = \varphi(b)\varphi(a/b) = \varphi(a) = a$이므로 $\varphi(a/b) = a/b$이다. 곧 $\varphi$는 $\mathbb{Q}_p$의 원소로 읽은 유리수를 움직이지 않는다.

$z \in \widehat{\mathbb{Z}}_p$라 하자. (1)에 의해 $1 + cz^2 = y^2$인 $y \in \mathbb{Q}_p$가 있다. 양쪽에 $\varphi$를 쓰면
$$
1 + c\,\varphi(z)^2 = \varphi(y)^2
$$
이고, 다시 (1)에 의해 $\varphi(z) \in \widehat{\mathbb{Z}}_p$이다. $n$이 자연수이고 $w \in p^n\widehat{\mathbb{Z}}_p$이면 $w = p^n z$인 $z \in \widehat{\mathbb{Z}}_p$가 있으므로 $\varphi(w) = p^n\varphi(z) \in p^n\widehat{\mathbb{Z}}_p$이다.

$x \in \mathbb{Q}_p$와 자연수 $n$을 잡자. $|x - r|_p \le p^{-n}$인 유리수 $r$가 있다([[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (iii)). $x - r \in p^n\widehat{\mathbb{Z}}_p$이므로 앞 문단에 의해 $\varphi(x - r) \in p^n\widehat{\mathbb{Z}}_p$이다. $\varphi(r) = r$이므로
$$
\begin{aligned}
&\varphi(x) - x \\
&\quad = (\varphi(x) - r) - (x - r) \\
&\quad = \varphi(x - r) - (x - r)
\end{aligned}
$$
이고, 오른쪽의 두 항이 모두 $p^n\widehat{\mathbb{Z}}_p$에 속하므로 $|\varphi(x) - x|_p \le p^{-n}$이다. 이것이 모든 자연수 $n$에서 성립하므로 $|\varphi(x) - x|_p = 0$, 곧 $\varphi(x) = x$이다.

**(3)의 증명.** 항등함수는 자기동형이다([[ring-homomorphism|환 준동형]]의 (6)의 (ii)). $\varphi$가 $\mathbb{Q}_p$의 자기동형이면 전사이므로 $\varphi(1) = 1$이고(그 항목의 (5)), (2)에 의해 항등함수이다.
:::

## 예시와 반례

:::example[실수체에서 자기 자신으로 가는 준동형]
$\varphi : \mathbb{R} \to \mathbb{R}$가 $\varphi(1) = 1$인 환 준동형이면 $\varphi$도 항등함수입니다. (2)의 증명과 같은 까닭으로 $\varphi$는 유리수를 움직이지 않습니다. $t \ge 0$이면 $t = \sqrt{t}\sqrt{t}$이므로([[square-root-exists|제곱근의 존재]]의 (1)) $\varphi(t) = \varphi(\sqrt{t})^2 \ge 0$입니다([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)).

이제 $\varphi(x) < x$인 $x$가 있다고 합시다. $\varphi(x) < r < x$인 유리수 $r$가 있고([[rationals-are-dense|유리수의 조밀성]]의 (2)), $x - r \ge 0$이므로 $\varphi(x) - r = \varphi(x - r) \ge 0$이 되어 모순입니다. $\varphi(x) > x$이면 $-x$에 같은 말을 하면 됩니다. "$p$진 정수이다"의 자리에 "$0$ 이상이다"가 들어갔습니다.
:::

:::example[1/2, 1/4, 1/3 이 2진 정수인지 제곱으로 보기]
$p = 2$, $x = \dfrac{1}{2}$이면 $1 + 8x^2 = 3$이고, $3 \not\equiv 1 \pmod{8}$이므로 $\mathbb{Q}_2$의 제곱이 아닙니다. $x = \dfrac{1}{4}$이면 $1 + 8x^2 = \dfrac{3}{2}$이고 $2$의 지수가 $-1$이므로 제곱이 아닙니다. $x = \dfrac{1}{3}$이면 $1 + 8x^2 = \dfrac{17}{9}$이고, $17$과 $9$가 모두 제곱이므로 제곱입니다. 세 수 가운데 $2$진 정수는 $\dfrac{1}{3}$뿐입니다.
:::

:::counterexample[복소수체의 항등이 아닌 자기동형]
켤레복소수를 취하는 함수는 $\mathbb{C}$에서 $\mathbb{C}$로의 환 동형사상이고 $i$를 $-i$로 보내므로 항등함수가 아닙니다([[complex-conjugate|켤레복소수]]의 (6)). (3)의 $\mathbb{Q}_p$를 $\mathbb{C}$로 바꾸면 거짓입니다. $\mathbb{C}$에서는 모든 수가 제곱이라서, 어떤 수가 제곱인지를 보는 것으로는 수를 가려낼 수 없습니다.
:::

:::counterexample[1 을 1 로 보내지 않는 경우]
모든 $x$를 $0$으로 보내는 함수 $\mathbb{Q}_p \to \mathbb{Q}_p$는 환 준동형이지만 항등함수가 아닙니다. (2)에서 $\varphi(1) = 1$이라는 가정을 뺄 수 없습니다. 다만 예외는 이것 하나입니다. $\varphi(1)^2 = \varphi(1)$이므로 $\varphi(1)$은 $0$이거나 $1$이고, $\varphi(1) = 0$이면 모든 $x$에서 $\varphi(x) = \varphi(x)\varphi(1) = 0$입니다.
:::

## 확인 질문

:::check[p = 2 일 때 1 + 2x² 으로는 왜 안 되는가?]
$x = 1$이면 $1 + 2x^2 = 3$은 $\mathbb{Q}_2$의 제곱이 아닌데 $1$은 $2$진 정수입니다. $8$을 곱하면 $x$가 어떤 $2$진 정수이든 $1 + 8x^2$이 법 $8$로 $1$과 합동이 되어 제곱입니다.
:::

:::check[p진수체의 자기동형이 연속임을 따로 확인해야 하는가?]
그럴 필요가 없습니다. (2)는 연속을 가정하지 않았고, 결론이 항등함수이므로 연속이라는 것도 따라 나옵니다. 증명에서 연속을 대신한 것은 $\varphi$가 $p^n\widehat{\mathbb{Z}}_p$를 $p^n\widehat{\mathbb{Z}}_p$ 안으로 보낸다는 사실입니다.
:::
