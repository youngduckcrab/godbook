---
title: 액스–그로텐디크 정리
title_en: The Ax–Grothendieck theorem
aliases: [Ax–Grothendieck theorem, Ax-Grothendieck theorem, 단사인 다항식 사상은 전사이다, injective polynomial maps are surjective, 다항식 사상]
kind: theorem
field: logic-foundations
msc: ["03C60", "14R15", "12L12"]
level: undergrad
summary: 대수적으로 닫힌 체 F 에서 Fⁿ 에서 Fⁿ 으로의 다항식 사상이 단사이면 전사이다. 유한체 위에서는 개수를 세어 알 수 있고, 표수가 소수인 대수적으로 닫힌 체와 복소수체로는 레프셰츠 원리로 옮긴다. 역은 성립하지 않고, 대수적으로 닫혀 있지 않은 체에서는 성립하지 않을 수 있다.
requires: [completeness-of-acf-and-lefschetz-principle, quantifier-elimination-for-algebraically-closed-fields, algebraically-closed-field, fields-as-structures, formula-with-parameters, quantifier-free-formulas-and-embeddings, function, injective-surjective-bijective, finite-set, subset-of-finite-set, image-of-finite-set, number-of-functions, prime-number, even-and-odd, rational-numbers-field, order-properties-of-reals, exponent-vectors, field, subfield, characteristic-of-a-ring, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables]
proof: full
sources:
  - ref: serre-finite-fields-infinite-fields
    loc: "§3, Theorem 3.1 과 Sketch of proof (pp.3–4)"
    checked: original
    note: "출처의 정리는 대수적으로 닫힌 체 위의 대수다양체에서 자기 자신으로의 단사인 사상에 관한 것이고, (2)는 그 가운데 Fⁿ 의 경우이다. 출처는 이 정리를 'proved independently by J.Ax and A.Grothendieck in the 60's' 라고 적는다."
  - ref: mathlib4-model-theory
    loc: "ax_grothendieck_of_locally_finite, genericPolyMapSurjOnOfInjOn, ACF_models_genericPolyMapSurjOnOfInjOn_of_prime, ax_grothendieck_univ, Mathlib/FieldTheory/AxGrothendieck.lean:43–241"
    checked: original
    note: "증명의 순서가 이 항목과 같다. 유한 부분체로 덮이는 체에서 개수를 세고, 계수를 변수로 둔 다항식 사상으로 문장을 만들고, 표수가 소수인 경우를 거쳐 표수 0 으로 옮긴다. 이 파일은 정의가능한 부분집합 위의 사상까지 다룬다. 이 항목은 Fⁿ 전체 위의 사상만 다룬다."
  - ref: judson-abstract-algebra
    loc: "22.4절 Exercises, 연습문제 14, 21, 22 (p.290)"
    checked: original
    note: "연습문제 14 는 표수가 p 인 정역에서 차의 pⁿ제곱이 pⁿ제곱의 차와 같다는 것, 21 은 p제곱하는 사상이 원소가 pⁿ 개인 체의 자기동형이라는 것, 22 는 그 체의 원소마다 p제곱근이 하나뿐이라는 것을 보이라는 문제이다. '표수가 p 인 체의 p제곱'은 대수적으로 닫힌 체에서 같은 사상을 본다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
대수적으로 닫힌 체는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 것이고, 부분체는 [[subfield|부분체]]의 것이다. 체 $F$와 정수 $n \ge 0$에 대하여 $F$의 원소의 길이 $n$인 열 전체의 집합 $F^n$과 대입한 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. $p_1, \dots, p_n \in F[X_1, \dots, X_n]$일 때
$$
\Phi(a) = (p_1(a), \dots, p_n(a))
$$
인 함수 $\Phi : F^n \to F^n$을 $p_1, \dots, p_n$이 정하는 $F^n$의 **다항식 사상**(polynomial map)이라 한다. 단사, 전사, 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 다음이 성립한다.

1. (유한 부분체로 덮이는 체) $K$가 체이고, $K$의 모든 유한 부분집합 $S$에 대하여 $S$를 포함하고 유한집합인 $K$의 부분체가 있다고 하자. $n \ge 0$이면 단사인 $K^n$의 다항식 사상은 전사이다.
2. (액스–그로텐디크 정리) $F$가 대수적으로 닫힌 체이고 $n \ge 0$이면, 단사인 $F^n$의 다항식 사상은 전사이고 따라서 전단사이다. 특히 $\mathbb{C}^n$에서 $\mathbb{C}^n$으로의 단사인 다항식 사상은 전사이다.
3. (역은 성립하지 않는다) $F$가 대수적으로 닫힌 체이면 $X_1^2 + X_1 \in F[X_1]$이 정하는 다항식 사상은 전사이고 단사가 아니다.
4. (대수적으로 닫혀 있지 않은 체) $X_1^3 \in \mathbb{Q}[X_1]$이 정하는 $\mathbb{Q}^1$의 다항식 사상은 단사이고 전사가 아니다. 따라서 (2)에서 $F$가 대수적으로 닫혀 있다는 가정을 "$F$는 표수가 $0$인 체이다"로 바꿀 수 없다.
:::

:::english
Algebraically closed fields, subfields, the set $F^n$ of sequences of length $n$ of elements of a field $F$ and the values $f(a)$ are those of the corresponding entries. For $p_1, \dots, p_n \in F[X_1, \dots, X_n]$ the function $\Phi : F^n \to F^n$ with
$$
\Phi(a) = (p_1(a), \dots, p_n(a))
$$
is called the **polynomial map** of $F^n$ given by $p_1, \dots, p_n$.

1. (Fields covered by finite subfields) Let $K$ be a field such that every finite subset $S$ of $K$ is contained in a finite subfield of $K$. If $n \ge 0$, then every injective polynomial map of $K^n$ is surjective.
2. (Ax–Grothendieck theorem) If $F$ is an algebraically closed field and $n \ge 0$, then every injective polynomial map of $F^n$ is surjective, hence bijective. In particular every injective polynomial map from $\mathbb{C}^n$ to $\mathbb{C}^n$ is surjective.
3. (The converse fails) If $F$ is an algebraically closed field, the polynomial map given by $X_1^2 + X_1 \in F[X_1]$ is surjective and not injective.
4. (Fields that are not algebraically closed) The polynomial map of $\mathbb{Q}^1$ given by $X_1^3 \in \mathbb{Q}[X_1]$ is injective and not surjective. Hence in (2) the hypothesis that $F$ is algebraically closed cannot be replaced by "$F$ is a field of characteristic $0$".
:::

## 직관

유한집합에서 자기 자신으로의 단사는 전사입니다. 개수를 세면 됩니다. $\mathbb{C}^n$은 무한집합이므로 이 논법을 바로 쓸 수 없습니다. 그런데 다항식 사상이라면 유한한 경우가 무한한 경우를 정합니다.

길은 셋입니다. 먼저 유한체 위의 다항식 사상은 유한집합에서 자기 자신으로의 함수입니다. 다음으로 표수가 $p$인 대수적으로 닫힌 체 가운데에는, 원소를 유한 개 잡으면 언제나 유한 부분체에 들어가는 것이 있습니다. 전사인지는 점 하나씩 확인하면 되고, 점 하나와 다항식의 계수는 유한 개의 원소이므로 유한 부분체 안에서 답이 나옵니다. 끝으로 "차수가 $d$ 이하인 다항식 $n$개가 정하는 사상이 단사이면 전사이다"는 $n$과 $d$를 정하면 $L_{\mathrm{ring}}$의 문장 하나입니다. 모든 소수 $p$에서 참인 문장은 [[completeness-of-acf-and-lefschetz-principle|레프셰츠 원리]]에 의해 $\mathbb{C}$에서도 참입니다.

복소수에 관한 진술을 유한집합의 개수 세기로 증명하는 셈입니다. 어떤 $\mathbb{C}^n$의 사상을 유한체 위의 사상으로 하나하나 바꾸는 것이 아니라, 문장의 참을 옮깁니다.

## 증명

:::idea
(1)은 계수와 목표점을 포함하는 유한 부분체에서 개수를 센다. (2)는 계수를 변수로 둔 문장을 써서, 표수가 소수이면 (1)이 쓰이는 체에서, 표수가 $0$이면 레프셰츠 원리로 옮긴다.
:::

:::hint
$b \in K^n$ 하나가 상에 든다는 것만 보이면 된다. $b$와 다항식의 계수를 모두 포함하는 유한 부분체 $K_0$에서 $\Phi$는 $K_0^n$을 어디로 보내는가?
:::

:::hint
모든 다항식 사상에 대해 한꺼번에 말하는 문장은 만들지 않아도 된다. $n$과 차수의 한계 $d$마다 문장을 하나씩 만든다.
:::

:::proof
"구조의 (n)"은 [[fields-as-structures|체를 구조로 보기]]의 (n), "닫힌 체의 (n)"은 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (n)이다.

**1의 증명.** $p_1, \dots, p_n$이 정하는 $\Phi : K^n \to K^n$이 단사이고 $b \in K^n$이라 하자. $p_1, \dots, p_n$의 계수 전체와 $b$의 항 전체로 이루어진 유한집합을 포함하는 유한 부분체 $K_0$을 잡는다. $K_0$은 합과 곱에 대해 닫혀 있으므로 $a \in K_0^n$이면 $\Phi(a) \in K_0^n$이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (7)). $K_0^n$은 유한집합이고([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)) $\Phi$를 $K_0^n$에 제한한 것은 단사 $K_0^n \to K_0^n$이다. 그 상을 $A$라 하면 $K_0^n$에서 $A \subseteq K_0^n$으로의 단사가 있으므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (3)에 의해 $A = K_0^n$이다. $b \in K_0^n$이므로 $\Phi(a) = b$인 $a \in K_0^n$이 있다.

**2의 증명.** *문장.* $n, d \ge 0$이라 하자. 전체 차수가 $d$ 이하인 길이 $n$인 지수 벡터는 유한 개이다([[exponent-vectors|지수 벡터]]의 (6)). 그것을 $\alpha_1, \dots, \alpha_M$으로 늘어놓고 $N = nM$으로 둔다. $\alpha_{j,k}$는 $\alpha_j$의 $k$번째 성분이다. $1 \le i \le n$에서 $\mathbb{Z}[X_1, \dots, X_{N+2n}]$의 두 원소
$$
\begin{aligned}
g_i &= \sum_{j=1}^{M} X_{(i-1)M+j} \prod_{k=1}^{n} X_{N+k}^{\,\alpha_{j,k}}, \\
g_i' &= \sum_{j=1}^{M} X_{(i-1)M+j} \prod_{k=1}^{n} X_{N+n+k}^{\,\alpha_{j,k}}
\end{aligned}
$$
를 둔다. 처음 $N$개의 변수가 다항식 $n$개의 계수를, 다음 $n$개와 그다음 $n$개가 두 점을 나타낸다. 양화사 없는 논리식
$$
\begin{aligned}
B_1 = {}&\textstyle\bigwedge_{i=1}^{n} [g_i - g_i' = 0] \\
&\to \textstyle\bigwedge_{i=1}^{n} [X_{N+i} \\
&\qquad\quad - X_{N+n+i} = 0], \\
B_2 = {}&\textstyle\bigwedge_{i=1}^{n} [g_i' - X_{N+i} = 0]
\end{aligned}
$$
과 문장
$$
\begin{aligned}
&A_{n,d} = \forall x_1 \cdots \forall x_N \\
&\quad \bigl(\forall x_{N+1} \cdots \forall x_{N+2n} B_1 \\
&\quad \to \forall x_{N+1} \cdots \forall x_{N+n} \\
&\qquad \exists x_{N+n+1} \cdots \exists x_{N+2n} B_2\bigr)
\end{aligned}
$$
을 둔다. 체 $F$의 원소의 길이 $N$인 열 $\vec{c}$는 다항식 $p_i = \sum_{j=1}^{M} c_{(i-1)M+j} X^{\alpha_j}$($1 \le i \le n$)를 정하고, 전체 차수가 $d$보다 큰 항이 없는 다항식 $n$개는 모두 이렇게 나온다. 이 다항식들이 정하는 사상을 $\Phi$라 하면, $\vec{c}$에서 $B_1$에 $\forall$을 붙인 논리식은 "$\Phi(x) = \Phi(y)$이면 $x = y$"를, $\to$의 오른쪽 논리식은 "모든 $x$에 대하여 $\Phi(y) = x$인 $y$가 있다"를 뜻한다([[formula-with-parameters|원소를 넣은 논리식]]의 (2)). 그러므로 다음이 성립한다.

(★) $F \models A_{n,d}$인 것은 정확히, 전체 차수가 $d$보다 큰 항이 없는 $n$개의 다항식이 정하는 $F^n$의 다항식 사상 가운데 단사인 것이 모두 전사일 때이다.

*표수가 소수 $p$일 때.* 닫힌 체의 (7)의 (ii)에 의해 표수가 $p$이고 (1)의 가정을 만족하는 대수적으로 닫힌 체 $E$가 있다. (1)과 (★)에 의해 모든 $n$, $d$에서 $E \models A_{n,d}$이다. 레프셰츠 원리의 (1)의 (ii)에 의해 $A_{n,d}$는 표수가 $p$인 모든 대수적으로 닫힌 체에서 참이다.

*표수가 $0$일 때.* 앞에서 보인 것에 의해 모든 소수 $p$에서 $A_{n,d}$가 표수가 $p$인 모든 대수적으로 닫힌 체에서 참이다. 레프셰츠 원리의 (2)의 (라)에서 (나)로 가는 방향에 의해 $A_{n,d}$는 표수가 $0$인 모든 대수적으로 닫힌 체에서 참이다.

이제 $F$가 대수적으로 닫힌 체이고 $p_1, \dots, p_n$이 정하는 $\Phi : F^n \to F^n$이 단사라 하자. $p_1, \dots, p_n$의 받침에 드는 지수 벡터는 유한 개이므로 그 전체 차수가 모두 $d$ 이하인 $d$가 있다. $F$의 표수는 소수이거나 $0$이므로([[characteristic-of-a-ring|환의 표수]]의 (3)) $F \models A_{n,d}$이고, (★)에 의해 $\Phi$는 전사이다.

**3의 증명.** $b \in F$이면 $Y^2 + Y - b$는 상수 다항식이 아니므로 근을 갖는다. 그래서 전사이다. $0$과 $-1$에서의 값은 모두 $0$이고, 체에서 $1 \ne 0$이므로 $0 \ne -1$이다. 그래서 단사가 아니다.

**4의 증명.** 유리수 $a < b$이면 $a^3 < b^3$이므로 단사이다. 상에 $2$가 든다면, 유리수는 분자와 분모가 둘 다 짝수는 아닌 분수로 쓸 수 있으므로([[rational-numbers-field|유리수체]]의 (2)의 (ii)) 둘 다 짝수는 아니고 $u^3 = 2v^3$인 정수 $u$와 자연수 $v$가 있다. $u^3$이 짝수이므로 $u$는 짝수이다. $u = 2w$로 쓰면 $4w^3 = v^3$이므로 $v$도 짝수가 되어 모순이다.
:::

## 예시와 반례

:::example[두 변수의 단사인 다항식 사상]
$\Phi(x, y) = (x, y + x^2)$은 어느 체 $F$에서나 $F^2$의 다항식 사상입니다. $x$가 같고 $y + x^2$이 같으면 $y$도 같으므로 단사이고, $\Phi(u, v - u^2) = (u, v)$이므로 전사입니다. 여기서는 역함수도 다항식 사상입니다.
:::

:::example[표수가 p 인 체의 p제곱]
$F$가 표수가 소수 $p$인 대수적으로 닫힌 체이고 $\Phi$가 $X_1^p$이 정하는 다항식 사상이라 합시다. $a^p = b^p$이면 $(a - b)^p = a^p - b^p = 0$이므로 $a = b$이고, $\Phi$는 단사입니다. (2)에 의해 전사이고, 이것은 $Y^p - b$에 근이 있다는 것과 같습니다. 그런데 역함수는 다항식 사상이 아닙니다. 모든 $a \in F$에서 $h(a^p) = a$인 다항식 $h$가 있다면, $F$가 무한집합이므로 $h(Y^p) = Y$입니다. $h$가 상수이면 왼쪽이 상수이고, 아니면 왼쪽의 차수가 $p \deg h \ge p > 1$이어서 모순입니다. (2)는 역함수가 다항식이라고 말하지 않습니다.
:::

:::counterexample[다항식이 아닌 단사]
$\mathbb{C}$에서 $\mathbb{C}$로의 함수 $\Psi$를, $z$가 $0$ 이상인 정수이면 $\Psi(z) = z + 1$, 아니면 $\Psi(z) = z$로 정합시다. $\Psi$는 단사이지만 $0$이 상에 들지 않습니다. (2)는 $F^n$에서 자기 자신으로의 단사 일반에 관한 말이 아닙니다.
:::

:::counterexample[정의역의 차원이 다른 경우]
$x$에 $(x, 0)$을 대응시키는 함수 $F^1 \to F^2$는 다항식으로 적히고 단사이지만 전사가 아닙니다. (1)의 증명은 $K_0^n$에서 같은 집합 $K_0^n$으로 가는 단사의 개수를 세므로, 다항식의 개수와 변수의 개수가 같아야 합니다.
:::

## 확인 질문

:::check[(2)를 바로 "모든 $F$에서 유한 부분체를 잡아" 증명하면 어디에서 막히나요?]
표수가 $0$인 체에는 유한 부분체가 없습니다. 부분체는 $1$을 원소로 갖고 $1, 1 + 1, 1 + 1 + 1, \dots$이 모두 다르기 때문입니다. 표수가 $p$여도 $\mathbb{Z}_p$ 위에서 대수적이 아닌 원소는 유한 부분체에 들 수 없습니다. 유한 부분체의 원소 $c$는 $1, c, c^2, \dots$ 가운데 같은 것이 있어 $\mathbb{Z}_p$ 위에서 대수적입니다. 그래서 표수마다 (1)을 쓸 수 있는 체 하나에서 증명하고 나머지 체에는 문장의 참을 옮깁니다.
:::

:::check[$n = 0$과 $n = 1$에서 (2)는 무엇을 말하나요?]
$n = 0$이면 $F^0$은 원소가 하나이므로 유일한 사상은 전단사입니다. $n = 1$이면 다항식 하나 $p$의 사상입니다. $p$가 상수이면 $F$의 원소가 둘 이상이어서 단사가 아니고, 상수가 아니면 $p - b$가 늘 근을 가지므로 단사인지와 상관없이 전사입니다. 그래서 $n = 1$에서는 (2)를 대수적으로 닫혀 있다는 정의에서 바로 얻습니다.
:::
