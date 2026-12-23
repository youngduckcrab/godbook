---
title: 하세–민코프스키 정리
title_en: The Hasse–Minkowski Theorem
aliases: [이차형식의 국소–대역 원리, 민코프스키–하세 정리, Hasse–Minkowski theorem, Hasse principle for quadratic forms, local–global principle for quadratic forms]
kind: theorem
field: number-theory
msc: ["11E12", "11E20", "11D09"]
level: undergrad
summary: 유리수 위의 이차형식이 유리수에서 등방인 것은 정확히 실수와 모든 소수의 p진수에서 등방일 때이다. 유리수 하나를 나타내는지도 같은 방법으로 판정된다. 변수가 셋이면 한 곳의 조건은 빼도 되지만 넷이면 뺄 수 없는 예가 있다.
proof: full
requires: [prime-number, rational-numbers-field, p-adic-numbers, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, real-quadratic-forms-up-to-equivalence, squares-in-2-adic-numbers, product-formula-and-quadratic-reciprocity, common-values-of-two-binary-forms, local-solvability, locally-isotropic-everywhere, hasse-minkowski-for-four-variables, hasse-minkowski-for-five-or-more-variables]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Theorem 6.1, p.73–75; Theorem 6.2 의 증명의 n = 1 인 부분, p.75"
    checked: original
    note: "Theorem 6.1 은 수체와 함수체 위의 비퇴화인 이차공간에 대한 정리이고 이름은 'Strong Minkowski-Hasse Theorem' 이다. (1)은 유리수체인 경우이며 퇴화하는 이차형식도 포함한다. Theorem 6.2 의 증명은 차원이 1 인 공간이 모든 곳에서 나타내어지면 유리수에서도 나타내어진다는 것을 −a 를 덧붙인 이차형식에 Theorem 6.1 을 써서 얻는다. (2)와 같은 말이고 같은 길이다."
  - ref: hasse-principle-blueprint
    loc: "Hasse--Minkowski 절, Theorem thm:Hasse-Minkowski, blueprint/src/quadratic_forms.tex:331–339; Theorem HM_of_degenerate, 341–350"
    checked: original
    note: "출처도 퇴화하는 이차형식을 포함해 진술하고, 퇴화하는 경우를 먼저 떼어 낸 다음 차원에 따라 나눈다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hasseMinkowski_of, HasseMinkowski/Main.lean:101–141; hasseMinkowski, 193–196; isotropic_of_radical_ne_bot, 46–52"
    checked: original
    note: "차원에 따라 나눈 결과를 대각형으로 고쳐 합치는 짜임이 (1)의 증명과 같다. 퇴화하는 경우는 isotropic_of_radical_ne_bot 으로 먼저 떼어 낸다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.4절 The Local-to-Global Principle of Hasse and Minkowski, Theorem 14.2.14, p.153"
    checked: original
    note: "계수가 0 이 아닌 유리수인 대각형의 방정식에 대한 진술이고 증명은 다른 책을 가리킨다."
  - ref: caruso-p-adic-computations
    loc: "1.3.2절 Local-global principle, Theorem 1.10, p.15"
    checked: original
    note: "전체 차수가 2 인 다항식의 방정식에 대한 진술이고 증명은 다른 책을 가리킨다. 상수항이 있는 방정식 q(x) = e 도 포함하므로 (2)의 꼴이 들어 있다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Theorem 1, 2, p.2; Theorem 3, p.3"
    checked: original
    note: "정수 계수의 이차 동차다항식에 대하여 (1)을 세 가지 꼴로 적고 증명은 적지 않는다. Theorem 1 과 2 는 p진수 대신 법 N 과 법 p 의 거듭제곱의 원시해로, Theorem 3 은 p진수체의 해로 적는다. 뒤따르는 문단들(p.4)은 이차방정식이 아니면 이 원리가 깨지는 예로 3X³ + 4Y³ + 5Z³ = 0 과 X⁴ − 17Y⁴ = 2Z² 을 든다. 직관의 마지막 문단에 뒤의 방정식이 나온다."
  - ref: liu-mcosker-legendre
    loc: "3 Proof of Theorem 1.1, p.5"
    checked: original
    note: "세 변수의 경우에 홀수인 소수와 실수의 조건에서 2 의 조건이 힐베르트 상호법칙으로 나온다고 적는다. (4)의 (i)에서 K₀ 이 ℚ₂ 인 경우와 같은 논법이다."
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, Theorem 1 뒤의 문단, p.2"
    checked: original
    note: "0 이 아닌 유리수 d 를 유리수에서 나타내는 것이 실수와 모든 ℚ_p 에서 나타내는 것과 같다는 (2)의 꼴을 세 제곱의 합에 쓴다. 7 을 ℚ₂ 에서 나타내지 못하고 다른 일곱 종류는 나타낸다는 것도 적는데, 예시 '세 제곱의 합으로 6 과 7' 의 판정과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $q$는 $\mathbb{Q}^n$ 위의 이차형식이다. [[rational-numbers-field|유리수]]체 $\mathbb{Q}$, $\mathbb{R}$, 또는 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]])에서 $q$가 등방이거나 $e$를 나타낸다는 말, "모든 곳", "모든 곳에서 국소 등방", "모든 곳에서 $e$를 나타낸다"는 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다. 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 것이다.

1. (하세–민코프스키 정리) $q$가 $\mathbb{Q}$에서 등방인 것은 정확히 $q$가 모든 곳에서 국소 등방일 때이다. $q$는 퇴화해도 된다.
2. (나타내는 유리수) $e$가 $0$이 아닌 유리수라 하자. $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 $q$가 모든 곳에서 $e$를 나타낼 때이다. $q$는 퇴화해도 된다.
3. (유한 개의 곳) $n \ge 3$이고 $a_1, \dots, a_n$이 $0$이 아닌 정수라 하자. $\mathsf{q}[a_1, \dots, a_n]$이 $\mathbb{Q}$에서 등방인 것은 정확히, $\mathbb{R}$와 $\mathbb{Q}_2$에서 등방이고 $a_1a_2a_3$을 나누는 모든 홀수인 소수 $p$에 대하여 $\mathbb{Q}_p$에서 등방일 때이다.
4. (한 곳을 빼는 것) $\mathbb{R}$와 모든 소수 $p$의 $\mathbb{Q}_p$ 가운데 하나를 $K_0$이라 하자.
   - (i) $n = 3$이고 $q$가 $K_0$을 뺀 모든 곳에서 등방이면, $q$는 $\mathbb{Q}$에서 등방이다. 따라서 $K_0$에서도 등방이다.
   - (ii) $n = 4$이면 그렇지 않다. $\mathsf{q}[1, 1, 1, -7]$은 $\mathbb{R}$와 모든 홀수인 소수 $p$의 $\mathbb{Q}_p$에서 등방이지만, $\mathbb{Q}_2$에서 비등방이고 $\mathbb{Q}$에서도 비등방이다.
:::

:::english
Let $n$ be a natural number and let $q$ be a quadratic form on $\mathbb{Q}^n$. Being isotropic or representing $e$ over $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{Q}_p$ (for a prime $p$), the word "everywhere", and the phrases "everywhere locally isotropic" and "represents $e$ everywhere" are those of the entry on everywhere locally isotropic forms. Quadratic forms, diagonal forms $\mathsf{q}[a_1, \dots, a_n]$, and nondegenerate forms are those of the entries on these notions.

1. (The Hasse–Minkowski theorem) The form $q$ is isotropic over $\mathbb{Q}$ if and only if $q$ is everywhere locally isotropic. Here $q$ may be degenerate.
2. (Represented rational numbers) Let $e$ be a nonzero rational number. The form $q$ represents $e$ over $\mathbb{Q}$ if and only if $q$ represents $e$ everywhere. Here $q$ may be degenerate.
3. (Finitely many places) Let $n \ge 3$ and let $a_1, \dots, a_n$ be nonzero integers. Then $\mathsf{q}[a_1, \dots, a_n]$ is isotropic over $\mathbb{Q}$ if and only if it is isotropic over $\mathbb{R}$ and $\mathbb{Q}_2$, and over $\mathbb{Q}_p$ for every odd prime $p$ dividing $a_1a_2a_3$.
4. (Omitting one place) Let $K_0$ be one of $\mathbb{R}$ and the fields $\mathbb{Q}_p$ for all primes $p$.
   - (i) If $n = 3$ and $q$ is isotropic everywhere except possibly over $K_0$, then $q$ is isotropic over $\mathbb{Q}$. Hence it is also isotropic over $K_0$.
   - (ii) This fails for $n = 4$. The form $\mathsf{q}[1, 1, 1, -7]$ is isotropic over $\mathbb{R}$ and over $\mathbb{Q}_p$ for every odd prime $p$, but it is anisotropic over $\mathbb{Q}_2$, and also over $\mathbb{Q}$.
:::

## 직관

유리수해가 있는지를 수를 넣어 보기만 해서는 끝까지 알 수 없습니다. 작은 수부터 넣어 보다가 해가 나오면 끝나지만, 나오지 않는다고 해서 해가 없는 것은 아닙니다. 이 정리는 변수가 여럿인 이차방정식에서 그 일을 유한 번의 계산으로 바꿉니다. (3)에 의해 살필 곳은 유한 개이고, 각 곳에서 등방인지는 부호와 힐베르트 기호로 판정됩니다. 계산이 끝나면 해가 있는지 없는지를 압니다.

(1)은 "$0$이 되는가", (2)는 "$e$가 되는가"를 묻습니다. 둘은 같은 물음입니다. $q$에 $-e$를 계수로 하나 덧붙이면 $e$를 나타내는 문제가 등방의 문제가 됩니다. $x^2 + y^2 + z^2 = 6$에 유리수해가 있는지는 $\mathsf{q}[1, 1, 1, -6]$이 등방인지와 같습니다.

세 변수에서는 한 곳을 살피지 않아도 되는데 네 변수에서는 왜 안 될까요? 세 변수에서 각 곳이 등방인지는 힐베르트 기호 하나의 부호이고, 모든 곳의 부호를 곱하면 $1$이라는 법칙이 있습니다. 한 곳만 혼자 어긋날 수 없습니다. 네 변수에서 비등방이려면 행렬식이 그 곳에서 제곱이라는 조건도 함께 필요합니다. 부호가 어긋나는 다른 곳이 있어도 거기서 행렬식이 제곱이 아니면 등방입니다. 그래서 $\mathbb{Q}_2$ 혼자 비등방일 수 있습니다.

이 정리는 이차방정식에 관한 것입니다. 네제곱이 들어 있는 방정식 가운데에는 모든 곳에서 국소에서 풀리지만 $\mathbb{Q}$에서 풀리지 않는 것이 있습니다. [[lind-reichardt-equation|린드–라이하르트 방정식]] $x^4 - 17y^4 = 2z^2$이 그 예입니다.

## 증명

:::idea
(1) 퇴화하면 양쪽이 모두 참이다. 비퇴화이면 정수 계수의 대각형으로 고치고 변수의 개수에 따라 이미 증명한 세 정리를 쓴다. (2)는 $-e$를 덧붙여 (1)로 옮긴다. (3)은 살필 필요가 없는 소수를 지운 것이고, (4)의 (i)은 세 변수의 등방을 힐베르트 기호 하나로 적어 곱 공식을 쓴다.
:::

:::hint
$q$를 $\mathbb{Q}$ 위에서 동치인 이차형식으로 바꾸면 각 곳에서 등방인지는 어떻게 됩니까?
:::

:::hint
(2)에서 $q$가 퇴화하면 대각형의 계수 가운데 $0$이 있습니다. 그 계수를 지워도 나타내는 값은 같습니다.
:::

:::proof
"국소 등방의 ($n$)", "대각화의 ($n$)", "나타내는 값의 ($n$)"은 차례로 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]], [[represented-values-and-isotropy|나타내는 값의 판정]]의 번호이다.

**(1)의 증명.** $q$가 $\mathbb{Q}$에서 등방이면 국소 등방의 (1)의 (i)에 의해 모든 곳에서 국소 등방이다. 거꾸로 $q$가 모든 곳에서 국소 등방이라 하자. $q$가 퇴화하면 국소 등방의 (4)에 의해 $\mathbb{Q}$에서 등방이다. $q$가 비퇴화라 하자. 국소 등방의 (3)에 의해 $q$와 $\mathbb{Q}$ 위에서 [[equivalent-quadratic-forms|동치]]인 $r = \mathsf{q}[a_1, \dots, a_n]$이고 $a_1, \dots, a_n$이 $0$이 아닌 정수인 것이 있다. 국소 등방의 (2)에 의해 $r$도 모든 곳에서 국소 등방이고, $r$이 $\mathbb{Q}$에서 등방임을 보이면 된다. $n \le 3$이면 국소 등방의 (6), $n = 4$이면 [[hasse-minkowski-for-four-variables|네 변수의 하세–민코프스키 정리]]의 (2), $n \ge 5$이면 [[hasse-minkowski-for-five-or-more-variables|다섯 변수 이상의 하세–민코프스키 정리]]에 의해 그렇다.

**(2)의 증명.** $\mathbb{Q}$에서 $e$를 나타내면 국소 등방의 (1)의 (ii)에 의해 모든 곳에서 $e$를 나타낸다. 거꾸로 $q$가 모든 곳에서 $e$를 나타낸다고 하자. 대각화의 (2)의 (ii)와 (4)의 (i)에 의해 $q$는 $\mathbb{Q}$ 위에서 어떤 $\mathsf{q}[b_1, \dots, b_n]$과 동치이고, 순서를 바꾸어 $b_1, \dots, b_m$은 $0$이 아니고 $b_{m+1}, \dots, b_n$은 $0$이라 해도 된다($0 \le m \le n$). 국소 등방의 (2)에 의해 $\mathsf{q}[b_1, \dots, b_n]$도 모든 곳에서 $e$를 나타내고, 이것이 $\mathbb{Q}$에서 $e$를 나타냄을 보이면 된다. $\mathbb{R}$에서 $0$이 아닌 값 $e$를 가지므로 영함수가 아니고, 따라서 $m \ge 1$이다. $K$가 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 $\mathbb{Q}_p$일 때, $(x_1, \dots, x_n) \in K^n$에서의 $\mathsf{q}[b_1, \dots, b_n]$의 값은 $(x_1, \dots, x_m)$에서의 $\mathsf{q}[b_1, \dots, b_m]$의 값과 같다. 따라서 $K$에서 $e$를 나타내는지는 둘이 같고, $\mathsf{q}[b_1, \dots, b_m]$은 모든 곳에서 $e$를 나타낸다. 나타내는 값의 (2)를 각 곳에 쓰면 $\mathsf{q}[b_1, \dots, b_m, -e]$는 모든 곳에서 국소 등방이고, (1)에 의해 $\mathbb{Q}$에서 등방이다. 다시 나타내는 값의 (2)를 $\mathbb{Q}$에 쓰면 $\mathsf{q}[b_1, \dots, b_m]$은 $\mathbb{Q}$에서 $e$를 나타낸다.

**(3)의 증명.** (1)과 국소 등방의 (7)의 (ii)이다.

**(4)의 증명.** (i) $q$가 퇴화하면 국소 등방의 (4)에 의해 $\mathbb{Q}$에서 등방이다. $q$가 비퇴화라 하자. (1)의 증명에서와 같이 $q$를 $0$이 아닌 정수 $a$, $b$, $c$에 대한 $\mathsf{q}[a, b, c]$로 바꾼다. $L$이 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 $\mathbb{Q}_p$일 때 나타내는 값의 (4)에 의해, $\mathsf{q}[a, b, c]$가 $L$에서 등방인 것은 정확히 방정식 $-acx^2 - bcy^2 = z^2$이 $L$에서 $(0, 0, 0)$이 아닌 해를 가질 때이다. 가정에 의해 이 방정식은 $K_0$을 뺀 모든 곳에서 그런 해를 갖는다. [[product-formula-and-quadratic-reciprocity|곱 공식과 이차 상호법칙]]의 (3)에 의해 $\mathbb{Q}$에서도 그런 해를 갖고, $\mathsf{q}[a, b, c]$는 $\mathbb{Q}$에서 등방이다. $K_0$에서 등방이라는 것은 국소 등방의 (1)의 (i)이다.

(ii) 계수에 양수와 음수가 모두 있으므로 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (6)에 의해 $\mathbb{R}$에서 등방이다. 처음 세 계수의 곱이 $1$이므로 국소 등방의 (7)의 (i)에 의해 모든 홀수인 소수 $p$의 $\mathbb{Q}_p$에서 등방이다. $-7 \equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $-7 = t^2$인 $t \in \mathbb{Q}_2$가 있고 $t \ne 0$이다. 대각화의 (4)의 (ii)에 의해 $\mathbb{Q}_2$ 위에서 $\mathsf{q}[1, 1, 1, -7]$은 $\mathsf{q}[1, 1, 1, 1]$과 동치이고, 뒤의 것은 [[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (3)의 (i)에 의해 비등방이다. 따라서 $\mathbb{Q}_2$에서 비등방이고([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (i)), 국소 등방의 (1)의 (i)에 의해 $\mathbb{Q}$에서도 비등방이다.
:::

## 예시와 반례

:::example[3x² + 5y² = 7z² + 11w² 에 해가 있다는 것을 해 없이 알기]
$\mathsf{q}[3, 5, -7, -11]$을 봅시다. (3)에 의해 살필 곳은 $\mathbb{R}$, $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_5$, $\mathbb{Q}_7$입니다. $\mathbb{R}$에서는 부호가 섞여 있어 등방입니다. $p$진수에서 네 변수의 대각형이 비등방이려면 네 계수의 곱 $1155 = 3 \cdot 5 \cdot 7 \cdot 11$이 제곱이어야 합니다([[common-values-of-two-binary-forms|두 변수 이차형식 둘이 함께 나타내는 값]]의 (1)). $1155$에서 $3$, $5$, $7$의 지수는 $1$이고 $1155 \equiv 3 \pmod 8$이므로 네 소수 어디에서도 제곱이 아닙니다. 따라서 모든 곳에서 등방이고, (1)에 의해 유리수해가 있습니다. 실제로 $3 \cdot 3^2 + 5 \cdot 3^2 = 72 = 7 \cdot 2^2 + 11 \cdot 2^2$입니다.
:::

:::example[세 제곱의 합으로 6 과 7]
(2)를 $\mathsf{q}[1, 1, 1]$에 써 봅시다. $e$가 양의 정수이면 $\mathsf{q}[1, 1, 1, -e]$는 $\mathbb{R}$와 모든 홀수인 소수의 $\mathbb{Q}_p$에서 등방이므로, $e$가 세 유리수의 제곱의 합인 것은 정확히 $\mathbb{Q}_2$에서 등방일 때입니다. $e = 7$이면 (4)의 (ii)에 의해 비등방입니다. $e = 6$이면 계수의 곱 $-6$에서 $2$의 지수가 $1$이라 $\mathbb{Q}_2$에서 제곱이 아니고, 따라서 등방입니다. $6 = 2^2 + 1^2 + 1^2$입니다.
:::

:::counterexample[네 변수에서 실수의 조건을 빼면]
$\mathsf{q}[1, 1, 1, 7]$은 모든 홀수인 소수의 $\mathbb{Q}_p$에서 등방이고, 계수의 곱 $7$이 $\mathbb{Q}_2$에서 제곱이 아니므로 $\mathbb{Q}_2$에서도 등방입니다. 그러나 계수가 모두 양수여서 $\mathbb{R}$에서 비등방이고 유리수해는 $(0, 0, 0, 0)$뿐입니다. 네 변수에서는 실수도 혼자 막힐 수 있습니다.
:::

:::counterexample[유리수 대신 정수에서 물으면]
$\mathsf{q}[1, 11]$은 $\mathbb{Q}$에서 $3$을 나타냅니다. $\left(\frac{1}{2}\right)^2 + 11\left(\frac{1}{2}\right)^2 = \frac{12}{4} = 3$입니다. 그러나 $x^2 + 11y^2 = 3$인 정수 $x$, $y$는 없습니다. $y = 0$이면 $x^2 = 3$이어야 하고, $y \ne 0$이면 왼쪽이 $11$ 이상입니다. (2)는 유리수에 관한 판정이고, 정수로 나타낼 수 있는지는 따로 따져야 합니다. 등방은 다릅니다. 유리수를 좌표로 갖고 값이 $0$인 벡터에 분모를 곱하면 정수를 좌표로 갖고 값이 $0$인 벡터가 됩니다.
:::

## 확인 질문

:::check[$n = 1$일 때 (1)과 (2)는 무엇을 말합니까?]
$q = \mathsf{q}[a]$입니다. (1)은 $a = 0$인 것이 어느 한 곳에서 $a = 0$인 것과 같다는 말입니다. (2)는 $a \ne 0$일 때 $e/a$가 유리수의 제곱인 것이 모든 곳에서 제곱인 것과 같다는 말이고, [[local-solvability|국소에서 풀린다는 것]]의 (2)와 같은 내용입니다.
:::

:::check[$\mathsf{q}[a, b, c]$($a$, $b$, $c$는 $0$이 아닌 정수)가 $\mathbb{R}$에서 비등방이면, 비등방인 $\mathbb{Q}_p$도 반드시 있습니까?]
있습니다. 모든 $\mathbb{Q}_p$에서 등방이라면 (4)의 (i)을 $K_0 = \mathbb{R}$에 써서 $\mathbb{R}$에서도 등방이어야 합니다. $\mathsf{q}[1, 1, 1]$에서는 그런 소수가 $2$입니다.
:::
