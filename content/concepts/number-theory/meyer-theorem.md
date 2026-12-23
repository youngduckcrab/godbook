---
title: 마이어의 정리
title_en: Meyer's Theorem
aliases: [다섯 변수의 부정부호 이차형식, Meyer theorem, indefinite rational quadratic forms in five variables]
kind: corollary
field: number-theory
msc: ["11E12", "11E20", "11D09"]
level: undergrad
summary: 변수가 다섯 이상인 유리수 위의 이차형식은 실수에서 등방이기만 하면 유리수에서 등방이다. 부호가 섞인 정수 계수의 대각형은 변수가 다섯 이상이면 모두 0 은 아닌 정수에서 값 0 을 갖는다. 변수가 넷이면 거짓이다.
proof: full
requires: [prime-number, rational-numbers-field, p-adic-numbers, quadratic-form-over-a-field, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, base-change-of-quadratic-forms, real-quadratic-forms-up-to-equivalence, five-variables-over-p-adic-numbers, locally-isotropic-everywhere, hasse-minkowski-theorem]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "6.1절 The local-global-principle of Minkowski and Hasse, Corollary 6.3 과 증명, p.75"
    checked: original
    note: "(1)이다. 이름 'Theorem of Meyer' 도 여기서 왔다. 인쇄된 진술에는 차원이 5 이상이라는 조건이 적혀 있지 않고, 증명은 ℚ_p 위의 비퇴화인 이차공간이 모두 등방이라고 적는다. 네 변수에서는 (4)와 같은 반례가 있으므로 이 항목은 조건 n ≥ 5 를 적는다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "meyer_of, HasseMinkowski/Main.lean:151–186; meyer, 198–202"
    checked: original
    note: "차원이 5 이상이고 실수로 옮긴 이차형식이 양수와 음수를 모두 값으로 가지면 유리수에서 등방이라는 진술이다. 증명은 (1)과 같이 하세–민코프스키 정리와 다섯 변수의 p진수에서의 등방을 합친다."
  - ref: clark-euclidean-adc-forms
    loc: "4.3절의 끝, Proposition 26 과 증명, p.19–20"
    checked: original
    note: "(3)과 같은 내용이다. 출처는 정역의 분수체 위에서 변수가 넷 이상인 비퇴화 이차형식이 실수의 조건만 맞으면 그 값을 나타낸다는 것(sign-universal)을 하세–민코프스키 정리에서 얻는다고 적는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "9.2절 Spinor norm, spinor genus, and strong approximation, Lemma 9.22 의 증명, p.128"
    checked: original
    note: "차원이 4 이상이면 아르키메데스가 아닌 모든 곳에서 0 이 아닌 값을 모두 나타내므로, 실수의 조건을 만족하는 값을 전역에서 나타낸다는 논법을 쓴다. (3)의 증명과 같은 논법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $q$는 $\mathbb{Q}^n$ 위의 이차형식이다. 이차형식은 [[quadratic-form-over-a-field|체 위의 이차형식]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이고, $\mathbb{Q}$, $\mathbb{R}$, [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$($p$는 [[prime-number|소수]])에서 등방이거나 $e$를 나타낸다는 말은 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다. 다음이 성립한다.

1. (마이어의 정리) $n \ge 5$이면, $q$가 $\mathbb{Q}$에서 등방인 것은 정확히 $q$가 $\mathbb{R}$에서 등방일 때이다.
2. (정수해) $n \ge 5$이고 $a_1, \dots, a_n$이 $0$이 아닌 정수이며 그 가운데 양수와 음수가 모두 있으면
   $$
   \begin{aligned}
   a_1x_1^2 + a_2x_2^2 + \cdots + a_nx_n^2 = 0
   \end{aligned}
   $$
   이고 모두 $0$은 아닌 정수 $x_1, \dots, x_n$이 있다.
3. (네 변수가 나타내는 유리수) $n \ge 4$이고 $q$가 비퇴화이며 $e$가 $0$이 아닌 [[rational-numbers-field|유리수]]라 하자. $q$가 $\mathbb{Q}$에서 $e$를 나타내는 것은 정확히 $q$가 $\mathbb{R}$에서 $e$를 나타낼 때이다. 곧 $q$가 $\mathbb{Q}$ 위에서 $\mathsf{q}[a_1, \dots, a_n]$과 동치이면, $a_1, \dots, a_n$ 가운데 $e$와 부호가 같은 것이 있을 때이다.
4. (네 변수의 반례) (1)은 $n = 4$에서 성립하지 않는다. $\mathsf{q}[1, 1, 1, -7]$은 $\mathbb{R}$에서 등방이지만 $\mathbb{Q}$에서 비등방이다.
:::

:::english
Let $n$ be a natural number and let $q$ be a quadratic form on $\mathbb{Q}^n$. Quadratic forms, nondegenerate forms and diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ are those of the entries on these notions, and being isotropic or representing $e$ over $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{Q}_p$ (for a prime $p$) is meant in the sense of the entry on everywhere locally isotropic forms. The following hold.

1. (Meyer's theorem) If $n \ge 5$, then $q$ is isotropic over $\mathbb{Q}$ if and only if $q$ is isotropic over $\mathbb{R}$.
2. (Integer solutions) If $n \ge 5$ and $a_1, \dots, a_n$ are nonzero integers among which there are both positive and negative ones, then there are integers $x_1, \dots, x_n$, not all zero, with
   $$
   \begin{aligned}
   a_1x_1^2 + a_2x_2^2 + \cdots + a_nx_n^2 = 0.
   \end{aligned}
   $$
3. (Rational numbers represented in four variables) Let $n \ge 4$, let $q$ be nondegenerate, and let $e$ be a nonzero rational number. Then $q$ represents $e$ over $\mathbb{Q}$ if and only if $q$ represents $e$ over $\mathbb{R}$. That is, if $q$ is equivalent over $\mathbb{Q}$ to $\mathsf{q}[a_1, \dots, a_n]$, this happens if and only if some $a_k$ has the same sign as $e$.
4. (A counterexample in four variables) Statement (1) fails for $n = 4$. The form $\mathsf{q}[1, 1, 1, -7]$ is isotropic over $\mathbb{R}$ but anisotropic over $\mathbb{Q}$.
:::

## 직관

하세–민코프스키 정리를 쓰려면 $\mathbb{R}$와 유한 개의 소수를 살펴야 합니다. 변수가 다섯 이상이면 소수 쪽은 살필 것이 없습니다. $\mathbb{Q}_p$ 위의 다섯 변수의 이차형식은 언제나 등방이기 때문입니다. 남는 조건은 실수 하나이고, 비퇴화인 대각형에서 그것은 계수의 부호가 섞여 있다는 말입니다.

그래서 (2)와 같은 놀라운 결론이 나옵니다. 계수가 아무리 크고 복잡해도, 다섯 개이고 부호가 섞여 있기만 하면 정수해가 있습니다. 합동식을 하나도 따지지 않습니다.

(3)은 같은 말을 변수 하나를 옮겨 적은 것입니다. $e$를 옮기면 다섯째 변수가 되므로 네 변수의 이차형식은 부호가 허락하는 유리수를 모두 나타냅니다. $\mathsf{q}[1, 1, 1, 1]$에 쓰면 양의 유리수는 모두 네 유리수의 제곱의 합입니다. 정수의 제곱으로 바꾸는 일은 여기서 하지 않습니다.

## 증명

:::idea
하세–민코프스키 정리의 조건 가운데 소수에 관한 것은 다섯 변수에서 저절로 성립한다. (2)는 유리수해의 분모를 없앤 것이고, (3)은 네 변수가 $p$진수에서 모든 값을 나타낸다는 것을 같은 방법으로 쓴다.
:::

:::hint
$n \ge 5$일 때 $q_{\mathbb{Q}_p}$에 관해 이미 아는 것은 무엇입니까?
:::

:::proof
**(1)의 증명.** $\mathbb{Q}$에서 등방이면 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 (1)의 (i)에 의해 $\mathbb{R}$에서 등방이다. 거꾸로 $q$가 $\mathbb{R}$에서 등방이라 하자. $p$가 소수이면 $q$를 $\mathbb{Q}_p$로 [[base-change-of-quadratic-forms|옮긴 이차형식]]은 $n \ge 5$차원인 공간 위의 이차형식이므로 [[five-variables-over-p-adic-numbers|p진수 위의 다섯 변수 이차형식]]의 (1)에 의해 등방이다. 따라서 $q$는 모든 곳에서 국소 등방이고, [[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (1)에 의해 $\mathbb{Q}$에서 등방이다.

**(2)의 증명.** $a_1, \dots, a_n$은 모두 $0$이 아니고 부호가 섞여 있으므로 [[real-quadratic-forms-up-to-equivalence|실수체 위의 이차형식의 분류]]의 (6)에 의해 $\mathsf{q}[a_1, \dots, a_n]$은 $\mathbb{R}$에서 등방이다. (1)에 의해 모두 $0$은 아닌 유리수 $y_1, \dots, y_n$이 있어 $a_1y_1^2 + \cdots + a_ny_n^2 = 0$이다. $y_1, \dots, y_n$을 정수의 몫으로 쓰고 그 분모를 모두 곱한 수를 $N$이라 하면, $x_k = Ny_k$는 정수이고 모두 $0$은 아니며 $a_1x_1^2 + \cdots + a_nx_n^2 = N^2 \cdot 0 = 0$이다.

**(3)의 증명.** $\mathbb{Q}$에서 $e$를 나타내면 모든 곳에서 국소 등방인 이차형식의 (1)의 (ii)에 의해 $\mathbb{R}$에서도 나타낸다. 거꾸로 $q$가 $\mathbb{R}$에서 $e$를 나타낸다고 하자. $p$가 소수이면 $q$를 $\mathbb{Q}_p$로 옮긴 이차형식은 비퇴화이고(이차형식을 다른 체로 옮기기의 (2)) $n \ge 4$이므로, p진수 위의 다섯 변수 이차형식의 (2)에 의해 $e$를 나타낸다. 따라서 $q$는 모든 곳에서 $e$를 나타내고, 하세–민코프스키 정리의 (2)에 의해 $\mathbb{Q}$에서 $e$를 나타낸다. 마지막 문장은 실수체 위의 이차형식의 분류의 (5)와 (1)이다.

**(4)의 증명.** 하세–민코프스키 정리의 (4)의 (ii)이다.
:::

## 예시와 반례

:::example[네 변수에서 막힌 식에 변수 하나 더하기]
$x^2 + y^2 + z^2 = 7w^2$의 유리수해는 $(0, 0, 0, 0)$뿐입니다. 오른쪽에 $7v^2$을 하나 더하면 (1)에 의해 해가 생깁니다. $1^2 + 2^2 + 3^2 = 14 = 7 \cdot 1^2 + 7 \cdot 1^2$입니다. $7v^2$ 대신 $0$이 아닌 어떤 유리수 $c$로 $cv^2$을 더해도 됩니다. 계수에 이미 양수와 음수가 있으므로 실수의 조건은 $c$의 부호와 관계없이 성립합니다.
:::

:::example[네 유리수의 제곱의 합]
$\mathsf{q}[1, 1, 1, 1]$에 (3)을 쓰면, $0$이 아닌 유리수 $e$가 네 유리수의 제곱의 합인 것은 정확히 $e > 0$일 때입니다. $7 = 2^2 + 1^2 + 1^2 + 1^2$이고
$$
\frac{7}{3} = \frac{21}{9} = \frac{4^2 + 2^2 + 1^2 + 0^2}{3^2}
$$
입니다. 세 제곱으로는 $7$을 나타내지 못하므로 넷은 셋으로 줄일 수 없습니다.
:::

:::counterexample[계수의 부호가 모두 같을 때]
$x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2 = 0$의 유리수해는 $(0, 0, 0, 0, 0)$뿐입니다. 변수를 아무리 늘려도 마찬가지입니다. 모든 $\mathbb{Q}_p$에서 등방이어도 실수의 조건을 뺄 수 없습니다. 계수가 모두 음수여도 그렇습니다.
:::

## 확인 질문

:::check[$n \ge 5$이고 $q$가 퇴화하면 (1)의 두 조건은 어떻게 됩니까?]
둘 다 참입니다. 퇴화하는 이차형식은 $\mathbb{Q}$에서 등방이고, 따라서 $\mathbb{R}$에서도 등방입니다. $\mathsf{q}[1, 1, 1, 1, 0]$은 $0$이 아닌 계수의 부호가 모두 같지만 $(0, 0, 0, 0, 1)$에서 값이 $0$입니다.
:::

:::check[$\mathsf{q}[3, 7, 11, -13, -17]$이 $\mathbb{Q}$에서 등방입니까? 소수를 하나라도 살펴야 합니까?]
등방입니다. 변수가 다섯이고 부호가 섞여 있으므로 (2)로 바로 압니다. 소수는 살피지 않아도 됩니다. 실제로 $3 \cdot 2^2 + 7 + 11 = 30 = 13 + 17$이므로 $(2, 1, 1, 1, 1)$이 해입니다.
:::
