---
title: 하세–민코프스키 정리로 판정하는 이차방정식
title_en: Deciding Quadratic Equations with the Hasse–Minkowski Theorem
aliases: [하세–민코프스키 정리의 예, 네 변수 이차방정식의 판정 예, examples of the Hasse–Minkowski theorem]
kind: proposition
field: number-theory
msc: ["11E12", "11D09", "11E20"]
level: undergrad
summary: 정수를 계수로 갖는 이차방정식 몇 개에 모두 0 은 아닌 유리수해가 있는지를 실수와 유한 개의 소수에서 끝까지 판정한다. 비등방인 곳이 둘인 네 변수의 식, 한 곳뿐인 식, 모든 곳에서 등방이어서 해가 있는 식, 섞인 항이 있는 식을 다룬다.
proof: full
requires: [prime-number, rational-numbers-field, p-adic-numbers, quadratic-form-over-a-field, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, real-quadratic-forms-up-to-equivalence, represented-values-and-isotropy, legendre-symbol, squares-in-p-adic-numbers, squares-in-2-adic-numbers, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, product-formula-and-quadratic-reciprocity, values-of-binary-forms-over-p-adic-numbers, common-values-of-two-binary-forms, locally-isotropic-everywhere, hasse-minkowski-theorem, meyer-theorem, lind-reichardt-equation]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1, p.73; Corollary 6.3, p.75"
    checked: original
    note: "판정에 쓰는 두 정리이다. Corollary 6.3 은 (1)의 (ii)에 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.4절 The Local-to-Global Principle of Hasse and Minkowski, Theorem 14.2.14 와 그 뒤의 두 문단, p.153"
    checked: original
    note: "역사와 맥락의 3x³ + 4y³ + 5z³ = 0 이 여기에 있다. 출처는 증명을 다른 책([Cas91, §18])에 맡긴다. 이 이차방정식의 정리가 쓸모 있는 까닭으로 p진수의 조건이 'easy to check' 라는 것을 든다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, 식 (3)과 각주 5, p.4"
    checked: original
    note: "3X³ + 4Y³ + 5Z³ = 0 을 셀머의 예로 든다. 국소에서 풀린다는 것은 보일 수 있다고만 적고, 전역해가 없다는 것의 증명은 삼차 수체의 산술을 쓴다고 각주에서 설명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고, $\mathbb{Q}$, $\mathbb{R}$, [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]])에서 등방이나 비등방이라는 말과 "모든 곳"은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다. "해"는 [[rational-numbers-field|유리수]]해를 뜻한다. 다음이 성립한다.

1. (두 곳에서 비등방)
   - (i) $\mathsf{q}[1, 1, -3, -3]$은 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 비등방이고 다른 모든 곳에서 등방이다. 따라서 $x^2 + y^2 = 3(z^2 + w^2)$의 해는 $(0, 0, 0, 0)$뿐이고, $x^2 + y^2 - 3z^2 = 3$에는 해가 없다.
   - (ii) $c$가 $0$이 아닌 유리수이면 $\mathsf{q}[1, 1, -3, -3, c]$는 $\mathbb{Q}$에서 등방이다.
2. (다른 두 곳) $\mathsf{q}[1, -2, -5, 10]$은 $\mathbb{Q}_2$와 $\mathbb{Q}_5$에서 비등방이고 다른 모든 곳에서 등방이다. 따라서 $x^2 - 2y^2 = 5(z^2 - 2w^2)$의 해는 $(0, 0, 0, 0)$뿐이다.
3. (한 곳에서만 비등방) $\mathsf{q}[1, 1, -7, -14]$는 $\mathbb{Q}_7$에서 비등방이고 다른 모든 곳에서 등방이다. 따라서 $x^2 + y^2 = 7z^2 + 14w^2$의 해는 $(0, 0, 0, 0)$뿐이다.
4. (해가 있는 식) $\mathsf{q}[-10, -7, -10, 6]$은 모든 곳에서 국소 등방이고, 따라서 $6w^2 = 10x^2 + 7y^2 + 10z^2$에는 $(0, 0, 0, 0)$이 아닌 해가 있다. $(x, y, z, w) = (1, 10, 8, 15)$가 그 하나이다.
5. (섞인 항이 있는 식)
   - (i) 값이 $x^2 + xy + y^2 - 2z^2$인 $\mathbb{Q}^3$ 위의 [[quadratic-form-over-a-field|이차형식]]은 $\mathbb{Q}_2$와 $\mathbb{Q}_3$에서 비등방이고 다른 모든 곳에서 등방이다. 따라서 $x^2 + xy + y^2 = 2z^2$의 해는 $(0, 0, 0)$뿐이다.
   - (ii) $x^2 + xy + y^2 = 7z^2$에는 $(0, 0, 0)$이 아닌 해가 있다. $(2, 1, 1)$이 그 하나이다.
:::

:::english
Diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ are those of the entry on diagonalization, and being isotropic or anisotropic over $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{Q}_p$ (for a prime $p$), as well as the word "everywhere", are those of the entry on everywhere locally isotropic forms. "Solution" means a solution in rational numbers. The following hold.

1. (Anisotropic at two places)
   - (i) The form $\mathsf{q}[1, 1, -3, -3]$ is anisotropic over $\mathbb{Q}_2$ and $\mathbb{Q}_3$ and isotropic everywhere else. Hence $(0, 0, 0, 0)$ is the only solution of $x^2 + y^2 = 3(z^2 + w^2)$, and $x^2 + y^2 - 3z^2 = 3$ has no solution.
   - (ii) If $c$ is a nonzero rational number, then $\mathsf{q}[1, 1, -3, -3, c]$ is isotropic over $\mathbb{Q}$.
2. (Two other places) The form $\mathsf{q}[1, -2, -5, 10]$ is anisotropic over $\mathbb{Q}_2$ and $\mathbb{Q}_5$ and isotropic everywhere else. Hence $(0, 0, 0, 0)$ is the only solution of $x^2 - 2y^2 = 5(z^2 - 2w^2)$.
3. (Anisotropic at one place only) The form $\mathsf{q}[1, 1, -7, -14]$ is anisotropic over $\mathbb{Q}_7$ and isotropic everywhere else. Hence $(0, 0, 0, 0)$ is the only solution of $x^2 + y^2 = 7z^2 + 14w^2$.
4. (An equation with solutions) The form $\mathsf{q}[-10, -7, -10, 6]$ is everywhere locally isotropic, and hence $6w^2 = 10x^2 + 7y^2 + 10z^2$ has a solution other than $(0, 0, 0, 0)$. One such solution is $(x, y, z, w) = (1, 10, 8, 15)$.
5. (Equations with a mixed term)
   - (i) The quadratic form on $\mathbb{Q}^3$ with values $x^2 + xy + y^2 - 2z^2$ is anisotropic over $\mathbb{Q}_2$ and $\mathbb{Q}_3$ and isotropic everywhere else. Hence $(0, 0, 0)$ is the only solution of $x^2 + xy + y^2 = 2z^2$.
   - (ii) The equation $x^2 + xy + y^2 = 7z^2$ has a solution other than $(0, 0, 0)$. One such solution is $(2, 1, 1)$.
:::

## 직관

계산의 차례는 늘 같습니다. 정수 계수의 대각형으로 고치고, 계수 셋을 골라 그것을 나누는 홀수인 소수와 $2$, $\mathbb{R}$만 남깁니다. 네 변수이면 네 계수의 곱이 그 곳에서 제곱인지부터 봅니다. 제곱이 아니면 바로 등방이고, 제곱일 때에만 힐베르트 기호를 계산하면 됩니다. (4)는 힐베르트 기호를 하나도 계산하지 않고 끝납니다.

해가 없을 때는 막힌 곳 하나가 증명입니다. 해가 있을 때는 정리가 해의 존재를 보장하므로, 작은 수에서 찾지 못해도 더 찾아볼 까닭이 있습니다. (4)에서 네 좌표가 모두 $0$ 이상 $12$ 이하인 정수로는 $(0, 0, 0, 0)$ 말고 해가 없습니다.

## 증명

:::idea
네 변수는 두 변수씩 나누어, 네 계수의 곱이 제곱인 곳에서만 두 힐베르트 기호를 견준다. 섞인 항이 있는 식은 제곱을 완성해 대각형으로 고친다.
:::

:::hint
$\mathsf{q}[a, b, -c, -d]$가 $\mathbb{Q}_p$에서 비등방일 조건은 $abcd$에 관한 것과 힐베르트 기호에 관한 것 둘입니다. 어느 쪽을 먼저 보는 것이 빠릅니까?
:::

:::proof
"공통값의 (1)"은 [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (1)이다. $K$가 $\mathbb{R}$이거나 어떤 $\mathbb{Q}_p$일 때 $\mathsf{q}[a, b, -c, -d]$가 $K$에서 비등방인 것은 정확히 $abcd$가 $K$의 제곱이고 $(a, b)_K \ne (c, d)_K$일 때라는 것이다. "국소 등방의 (7)"은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 (7)이고, "홀수 기호의 ($n$)", "2의 기호의 ($n$)"은 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]와 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 번호이다. $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]이다. 한 곳에서 비등방이면 모든 곳에서 국소 등방인 이차형식의 (1)의 (i)에 의해 $\mathbb{Q}$에서 비등방이고, 이것이 (1), (2), (3), (5)의 "따라서"의 까닭이다.

**(1)의 증명.** (i) $a = b = 1$, $c = d = 3$이다. $abcd = 9$는 모든 $K$에서 제곱이고 $(1, 1)_K = 1$이므로, 비등방인 것은 정확히 $(3, 3)_K = -1$일 때이다. $\mathbb{R}$에서는 $3 > 0$이므로 $1$이다([[hilbert-symbol|힐베르트 기호]]의 (7)). $3 \equiv 3 \pmod 4$이므로 2의 기호의 (2)에 의해 $(3, 3)_2 = -1$이고, 홀수 기호의 (3)의 (iii)에 의해 $(3, 3)_3 = -1$이다. $p \ge 5$이면 홀수 기호의 (4)에 의해 $1$이다. $x^2 + y^2 - 3z^2 = 3$의 해가 있으면 $\mathsf{q}[1, 1, -3, -3]$의 $(x, y, z, 1)$에서의 값이 $0$이 되어 $\mathbb{Q}$에서 등방이다. 그렇지 않으므로 해가 없다.

(ii) 계수가 모두 $0$이 아니고 양수와 음수가 모두 있으므로 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (6)에 의해 $\mathbb{R}$에서 등방이다. [[meyer-theorem|마이어의 정리]]의 (1)을 쓴다.

**(2)의 증명.** $a = 1$, $b = -2$, $c = 5$, $d = -10$이다. $abcd = 100$은 모든 $K$에서 제곱이고 $(1, -2)_K = 1$이므로, 비등방인 것은 정확히 $(5, -10)_K = -1$일 때이다. 힐베르트 기호의 (5)와 (1)에 의해
$$
\begin{aligned}
(5, -10)_K &= (5, 50)_K \\
&= (5, 2)_K
\end{aligned}
$$
이다. $\mathbb{R}$에서는 $1$이다. 2의 기호의 (3)에 의해 $(2, 5)_2 = \lambda_8(5) = -1$이다. 홀수 기호의 (3)의 (ii)에 의해 $(5, 2)_5 = \left(\frac{2}{5}\right) = -1$이다. $p$가 $2$도 $5$도 아니면 홀수 기호의 (4)에 의해 $1$이다.

**(3)의 증명.** $a = b = 1$, $c = 7$, $d = 14$이고 $abcd = 98 = 2 \cdot 7^2$이다. $\mathbb{R}$에서는 부호가 섞여 있으므로 등방이다. $2$는 $\mathbb{Q}_2$에서 제곱이 아니므로([[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)) $\mathbb{Q}_2$에서 등방이다. 처음 세 계수의 곱은 $-7$이므로 국소 등방의 (7)의 (i)에 의해 $2$도 $7$도 아닌 소수 $p$의 $\mathbb{Q}_p$에서 등방이다. $\mathbb{Q}_7$에서는 $2 \equiv 3^2 \pmod 7$이므로 $98$이 제곱이다([[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)). 힐베르트 기호의 (5)와 (1)에 의해 $(7, 14)_7 = (7, -98)_7 = (7, -2)_7$이고, 홀수 기호의 (3)의 (ii)에 의해 이것은 $\left(\frac{-2}{7}\right)$이다. $1^2, 2^2, 3^2$은 법 $7$로 $1$, $4$, $2$이고 $-2 \equiv 5$는 여기에 없으므로 이 값은 $-1$이다. $(1, 1)_7 = 1$과 다르므로 비등방이다.

**(4)의 증명.** 부호가 섞여 있으므로 $\mathbb{R}$에서 등방이다. 국소 등방의 (7)에 의해, 처음 세 계수의 곱 $-700$을 나누는 소수 $2$, $5$, $7$에서만 살피면 된다. $a = -10$, $b = -7$, $c = 10$, $d = -6$이고
$$
\begin{aligned}
abcd &= -4200 \\
&= -2^3 \cdot 3 \cdot 5^2 \cdot 7
\end{aligned}
$$
이다. $2$와 $7$의 지수가 홀수이므로 $\mathbb{Q}_2$와 $\mathbb{Q}_7$에서 제곱이 아니다. $-4200 = 5^2 \cdot (-168)$이고 $-168 \equiv 2 \pmod 5$이며 $\left(\frac{2}{5}\right) = -1$이므로 $\mathbb{Q}_5$에서도 제곱이 아니다. 공통값의 (1)에 의해 세 곳에서 모두 등방이다. [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (3)에 의해 $\mathbb{Q}$에서 등방이다. 적힌 해는 $10 + 700 + 640 = 1350 = 6 \cdot 225$로 확인된다.

**(5)의 증명.** (i) $x^2 + xy + y^2 = \left(x + \frac{y}{2}\right)^2 + 3\left(\frac{y}{2}\right)^2$이므로, 이 이차형식의 $(x, y, z)$에서의 값은 $\left(x + \frac{y}{2}, \frac{y}{2}, z\right)$에서의 $\mathsf{q}[1, 3, -2]$의 값이다. $(x, y, z)$를 $\left(x + \frac{y}{2}, \frac{y}{2}, z\right)$로 보내는 사상은 $\mathbb{Q}^3$의 동형사상이므로 둘은 [[equivalent-quadratic-forms|동치]]이고, 모든 곳에서 국소 등방인 이차형식의 (2)에 의해 각 곳에서 등방인지가 같다. [[represented-values-and-isotropy|나타내는 값의 판정]]의 (2)와 [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]의 (1)에 의해, $\mathsf{q}[1, 3, -2]$가 $K$에서 등방인 것은 정확히 $\mathsf{q}[1, 3]$이 $K$에서 $2$를 나타낼 때, 곧 $(2, -3)_K = (1, 3)_K = 1$일 때이다. $\mathbb{R}$에서는 $2 > 0$이므로 $1$이다. $-3 \equiv 5 \pmod 8$이므로 $(2, -3)_2 = \lambda_8(-3) = -1$이고, 홀수 기호의 (3)의 (ii)에 의해 $(-3, 2)_3 = \left(\frac{2}{3}\right) = -1$이다. $p \ge 5$이면 홀수 기호의 (4)에 의해 $1$이다.

(ii) $2^2 + 2 \cdot 1 + 1^2 = 7$이다.
:::

## 역사와 맥락

이차방정식에서 통하는 이 원리가 삼차방정식에서는 통하지 않습니다. 윌리엄 스타인의 책은 셀머가 다음 방정식으로 그것을 보였다고 적습니다.
$$
3x^3 + 4y^3 + 5z^3 = 0
$$
이 방정식은 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 $(0, 0, 0)$이 아닌 해를 갖지만 $\mathbb{Q}$에서는 갖지 않습니다. 이 사이트는 이 사실을 증명하지 않습니다. 네제곱이 들어 있는 예인 [[lind-reichardt-equation|린드–라이하르트 방정식]]은 증명과 함께 실려 있습니다.

## 예시와 반례

:::example[(1)의 (ii)에서 해 찾아보기]
$c = 7$이면 $x^2 + y^2 + 7v^2 = 3(z^2 + w^2)$입니다. $4 + 1 + 7 = 12 = 3 \cdot 4$이므로 $(x, y, z, w, v) = (2, 1, 2, 0, 1)$이 해입니다. $c = -7$이면 $x^2 + y^2 = 3(z^2 + w^2) + 7v^2$이고, $1 + 9 = 3 + 7$이므로 $(1, 3, 1, 0, 1)$이 해입니다.
:::

:::example[비등방인 곳의 개수]
(1)과 (2)에서는 비등방인 곳이 둘이고 (3)에서는 하나입니다. (1)과 (2)처럼 네 계수의 곱이 유리수의 제곱이면 비등방인 것은 $(a, b)_K (c, d)_K = -1$과 같으므로, [[product-formula-and-quadratic-reciprocity|곱 공식]]에 의해 그런 곳의 개수가 짝수입니다. (3)에서 곱 $98$은 유리수의 제곱이 아닙니다. $(1, 1)_K(7, 14)_K = -1$인 곳은 $\mathbb{Q}_2$와 $\mathbb{Q}_7$ 둘이지만, $\mathbb{Q}_2$에서는 $98$이 제곱이 아니어서 등방입니다.
:::

:::counterexample[계수를 나누는 소수마다 막히는 것은 아니다]
(4)의 식에서 $2$, $3$, $5$, $7$은 모두 어떤 계수를 나누지만 네 곳에서 모두 등방입니다. 살필 소수를 고르는 것과 거기서 막힌다는 것은 다른 말입니다.
:::

## 확인 질문

:::check[$x^2 + y^2 = 3z^2 + 7w^2$은 $\mathsf{q}[1, 1, -3, -3]$의 식과 계수 하나만 다릅니다. $(0, 0, 0, 0)$이 아닌 해가 있는지 힐베르트 기호 없이 판정해 보세요.]
있습니다. $a = b = 1$, $c = 3$, $d = 7$이고 $abcd = 21$입니다. 살필 곳은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$입니다. 부호가 섞여 있고, $21 \equiv 5 \pmod 8$이므로 $\mathbb{Q}_2$에서 제곱이 아니며, $3$의 지수가 $1$이므로 $\mathbb{Q}_3$에서도 제곱이 아닙니다. 세 곳에서 모두 등방입니다. $9 + 1 = 3 + 7$에서 $(3, 1, 1, 1)$이 해입니다.
:::

:::check[$x^2 + xy + y^2 = 3z^2$에는 $(0, 0, 0)$이 아닌 해가 있습니까?]
있습니다. $1 + 1 + 1 = 3$이므로 $(1, 1, 1)$이 해입니다. 해가 눈에 보이면 국소의 조건을 살필 필요가 없습니다.
:::
