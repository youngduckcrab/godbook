---
title: 사원수 대수의 동형과 이차형식의 동치
title_en: Isomorphism of Quaternion Algebras and Equivalence of Quadratic Forms
aliases: [사원수 대수의 동형 판정, 노름 형식에 의한 분류, isomorphism of quaternion algebras, norm form criterion]
kind: theorem
field: ring-theory
msc: ["16K20", "11E04"]
level: undergrad
summary: 두 사원수 대수가 동형인 것은 노름 형식이 동치인 것과 같고, 순사원수로 제한한 세 변수 형식이 동치인 것과도 같다. 한쪽 계수가 같은 두 사원수 대수가 동형인지는 다른 쪽 계수의 비가 이차형식의 값인지로 판정한다.
requires: [field, characteristic-of-a-ring, quaternion-algebra, conjugation-and-reduced-norm, equivalent-quadratic-forms, diagonalization-of-quadratic-forms, isotropic-quadratic-form, witt-cancellation-theorem, represented-values-and-isotropy, hilbert-symbol]
proof: full
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Lemma 7.9, p.85; Lemma 7.10, p.86"
    checked: original
    note: "(1)의 (가), (나), (다)가 같다는 것은 Lemma 7.9 이다. 비트의 소거 정리와, 직교하는 두 순사원수가 부호만 바꾸며 교환한다는 것을 쓰는 증명의 길도 같다. 출처는 표준기저를 옮기는 등거리 사상을 잡고, 이 항목은 직교 기저를 되찾는 정리를 쓴다. Lemma 7.10 은 ab 와 cd 의 비가 제곱일 때 두 대수가 동형인 것이 두 변수 형식 [a, b] 와 [c, d] 의 동치와 같다는 것이다. (2)는 첫째 수가 같은 두 대수를 다루어 조건이 다르고, 소거 정리로 두 변수 형식의 동치로 바꾸는 점이 비슷하다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $a, b, a', b' \in k^{\times}$라 하자. $\operatorname{Quat}_k(a, b)$는 [[quaternion-algebra|체 위의 사원수 대수]]의 것, 이차형식의 동치는 [[equivalent-quadratic-forms|이차형식의 동치]]의 것, 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것, $\mathsf{N}_k(a)$는 [[hilbert-symbol|힐베르트 기호]]의 것이다. 다음이 성립한다.

1. (노름 형식으로 판정하기) 다음은 서로 동치이다.
   - (가) $k$-대수로서 $\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(a', b')$이다.
   - (나) $\mathsf{q}[1, -a, -b, ab]$와 $\mathsf{q}[1, -a', -b', a'b']$은 동치이다. 곧 두 대수의 노름 형식은 동치이다.
   - (다) $\mathsf{q}[-a, -b, ab]$와 $\mathsf{q}[-a', -b', a'b']$은 동치이다.
   - (라) $\mathsf{q}[a, b, -ab]$와 $\mathsf{q}[a', b', -a'b']$은 동치이다.
2. (한 계수가 같을 때) $k$-대수로서 $\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(a, b')$인 것은 정확히 $bb' \in \mathsf{N}_k(a)$일 때이다. 곧 $bb' = z^2 - ax^2$인 $x, z \in k$가 있을 때이다.
:::

:::english
Let $k$ be a field of characteristic different from $2$ and let $a, b, a', b' \in k^{\times}$. The algebra $\operatorname{Quat}_k(a, b)$ is that of the entry on quaternion algebras over a field, equivalence of quadratic forms and the diagonal forms $\mathsf{q}[a_1, \dots, a_n]$ are those of the corresponding entries, and $\mathsf{N}_k(a)$ is that of the entry on the Hilbert symbol. The following hold.

1. (Criterion by the norm form) The following are equivalent.
   - (a) $\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(a', b')$ as $k$-algebras.
   - (b) $\mathsf{q}[1, -a, -b, ab]$ and $\mathsf{q}[1, -a', -b', a'b']$ are equivalent. That is, the norm forms of the two algebras are equivalent.
   - (c) $\mathsf{q}[-a, -b, ab]$ and $\mathsf{q}[-a', -b', a'b']$ are equivalent.
   - (d) $\mathsf{q}[a, b, -ab]$ and $\mathsf{q}[a', b', -a'b']$ are equivalent.
2. (One coefficient in common) $\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(a, b')$ as $k$-algebras exactly when $bb' \in \mathsf{N}_k(a)$. That is, exactly when there are $x, z \in k$ with $bb' = z^2 - ax^2$.
:::

## 직관

대수의 동형은 곱셈 전체를 맞추어야 하고, 이차형식의 동치는 노름의 값만 맞추면 됩니다. 뒤의 것이 훨씬 약한 요구처럼 보이는데도 둘이 같습니다. 순사원수 $v$는 $v^2 = -\operatorname{nrd}(v)$를 만족하므로 노름을 알면 제곱을 압니다. 또 두 순사원수가 노름 형식에 관하여 직교한다는 것은 $vw = -wv$라는 말입니다. 그래서 노름만 맞추어도 "$x^2 = a$, $y^2 = b$, $xy = -yx$"인 두 원소를 상대 대수에서 찾을 수 있고, 사원수 대수는 그런 두 원소로 정해집니다.

이차형식 쪽에는 동치를 판정하는 도구가 많습니다. 체가 $\mathbb{R}$이나 $\mathbb{Q}_p$이면 불변량 몇 개만 비교하면 되고, $\mathbb{Q}$이면 $\mathbb{R}$과 모든 $\mathbb{Q}_p$에서 그렇게 비교하면 됩니다. 이 정리는 그 도구를 비가환 대수의 분류에 쓸 수 있게 해 줍니다.

## 증명

:::idea
(가)⇒(나)는 동형사상이 노름을 보존한다는 것, (나)⇒(다)는 첫 계수 $1$의 소거, (다)⇒(가)는 노름이 $-a$, $-b$이고 직교하는 두 순사원수에 보편 성질을 쓰는 것이다.
:::

:::hint
(다)가 성립하면 $\operatorname{Quat}_k(a', b')$의 순사원수의 공간에 노름이 $-a$, $-b$, $ab$인 직교 기저가 있다.
:::

:::hint
(2)에서는 (1)의 (나)에서 계수 $1$과 $-a$를 소거한다. 남는 $\mathsf{q}[-b, ab]$는 $-b$에 $\mathsf{q}[1, -a]$를 곱한 것이다.
:::

:::proof
$Q = \operatorname{Quat}_k(a, b)$, $Q' = \operatorname{Quat}_k(a', b')$이라 하자. 노름 $\operatorname{nrd}$와 순사원수의 공간 $Q'_0$은 [[conjugation-and-reduced-norm|사원수 대수의 켤레와 노름 형식]]의 것이다.

**1의 증명.** (가)⇒(나). $f : Q \to Q'$이 $k$-대수의 동형사상이면 사원수 대수의 켤레와 노름 형식의 (3)의 (ii)에 의해 모든 $q \in Q$에서 $\operatorname{nrd}(f(q)) = \operatorname{nrd}(q)$이다. $f$는 $k$ 위의 벡터공간의 동형사상이므로 두 노름 형식은 동치이다. 같은 항목의 (4)의 (i)에 의해 두 노름 형식은 차례로 (나)의 두 대각형과 동치이고, 이차형식의 동치의 (1)에 의해 (나)가 성립한다.

(나)⇒(다). 계수가 모두 $0$이 아니므로 [[witt-cancellation-theorem|비트의 소거 정리]]의 (1)에 의해 첫 계수 $1$을 지울 수 있다.

(다)⇒(가). 사원수 대수의 켤레와 노름 형식의 (4)의 (iii)에 의해 $\operatorname{nrd}$를 $Q'_0$으로 제한한 것은 $\mathsf{q}[-a', -b', a'b']$과 동치이므로 $\mathsf{q}[-a, -b, ab]$와도 동치이다. 이차형식의 대각화의 (2)의 (ii)에 의해 $\operatorname{nrd}$에 관하여 직교이고 $\operatorname{nrd}(v_1) = -a$, $\operatorname{nrd}(v_2) = -b$, $\operatorname{nrd}(v_3) = ab$인 $Q'_0$의 기저 $v_1, v_2, v_3$이 있다. 사원수 대수의 켤레와 노름 형식의 (3)의 (i)에 의해 $v_1^2 = -\operatorname{nrd}(v_1) = a$, $v_2^2 = b$이고, (4)의 (iii)에 의해 $v_1v_2 = -v_2v_1$이다. $\dim_k Q' = 4$이므로 체 위의 사원수 대수의 (2)의 (ii)에 의해 $Q \cong Q'$이다.

(다)와 (라). 이차형식의 대각화의 (1)의 (iii)에 의해 (라)의 두 대각형은 (다)의 두 대각형의 $-1$배이다. 이차형식의 동치의 (3)의 (iv)에 의해 $-1$을 곱해도 동치는 유지되고, 한 번 더 곱하면 처음으로 돌아온다.

**2의 증명.** (1)에 의해 두 대수가 동형인 것은 정확히 $\mathsf{q}[1, -a, -b, ab]$와 $\mathsf{q}[1, -a, -b', ab']$이 동치일 때이다. 비트의 소거 정리의 (2)에 의해 이것은 정확히 $g = \mathsf{q}[-b, ab]$와 $g' = \mathsf{q}[-b', ab']$이 동치일 때이다. $c \in k^{\times}$이면 $\mathsf{q}[-c, ac]$가 $(z, x)$에서 갖는 값은 $-c(z^2 - ax^2)$이므로, $\mathsf{q}[-c, ac]$가 나타내는 $k^{\times}$의 원소는 정확히 $-cn$($n \in \mathsf{N}_k(a)$)이다.

$g$와 $g'$이 동치라 하자. $1 \in \mathsf{N}_k(a)$이므로 $g'$은 $-b'$을 나타내고, [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (ii)에 의해 $g$도 $-b'$을 나타낸다. 따라서 $b' = bn$인 $n \in \mathsf{N}_k(a)$가 있고 $bb' = b^2n$이다. 힐베르트 기호의 (3)의 (i)에 의해 $\mathsf{N}_k(a)$는 제곱을 모두 포함하는 $k^{\times}$의 부분군이므로 $bb' \in \mathsf{N}_k(a)$이다.

거꾸로 $bb' \in \mathsf{N}_k(a)$라 하자. $n = b'b^{-1} = bb' \cdot (b^{-1})^2 \in \mathsf{N}_k(a)$이고 $-b' = -bn$이므로 $g$는 $-b'$을 나타낸다. $g'$도 $-b'$을 나타낸다. 또 $(-b')(ab') = (b'b^{-1})^2(-b)(ab)$이므로 [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (iii)에 의해 $g$와 $g'$은 동치이다.
:::

## 예시와 반례

:::example[$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 $\operatorname{Quat}_{\mathbb{Q}}(-1, -2)$는 동형이다]
$bb' = 2 = 1^2 + 1^2$이므로 (2)에 의해 동형입니다. 실제로 $\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$에서 $x = i$, $y = j + l$로 두면 $x^2 = -1$이고
$$
\begin{aligned}
y^2 &= j^2 + l^2 + jl + lj \\
&= -1 - 1 + 0 = -2, \\
xy &= l - j = -yx
\end{aligned}
$$
입니다.
:::

:::example[$\operatorname{Quat}_{\mathbb{Q}}(-1, -1)$과 $\operatorname{Quat}_{\mathbb{Q}}(-1, -3)$은 동형이 아니다]
동형이면 (2)에 의해 $3$이 유리수의 제곱 둘의 합이어야 합니다. 분모를 통분하고 $3$으로 나눈 나머지를 보면 그런 유리수는 없습니다. 이차형식의 말로는 $x^2 + y^2 + z^2 + w^2$과 $x^2 + y^2 + 3z^2 + 3w^2$이 $\mathbb{Q}$ 위에서 동치가 아니라는 것입니다. 두 대수를 실수로 확대하면 모두 $\mathbf{H}$와 동형이므로 실수에서는 구별할 수 없습니다.
:::

:::counterexample[노름 형식의 행렬식으로는 구별할 수 없다]
노름 형식의 대칭행렬의 행렬식은 언제나 제곱 $(ab)^2$입니다. $\operatorname{Quat}_{\mathbb{R}}(1, 1)$과 $\operatorname{Quat}_{\mathbb{R}}(-1, -1)$의 노름 형식 $\mathsf{q}[1, -1, -1, 1]$과 $\mathsf{q}[1, 1, 1, 1]$은 행렬식이 모두 $1$이지만, 앞의 것만 등방이므로 동치가 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{Quat}_k(a, b) \cong \operatorname{Quat}_k(a, -b)$인 것은 언제인가?]
(2)에 의해 정확히 $-b^2 \in \mathsf{N}_k(a)$일 때이고, $\mathsf{N}_k(a)$가 제곱을 포함하는 군이므로 정확히 $-1 \in \mathsf{N}_k(a)$일 때입니다. $b$에 상관없는 조건입니다. $k = \mathbb{Q}$이고 $a = 2$이면 $-1 = 1^2 - 2 \cdot 1^2$이므로 언제나 동형입니다.
:::

:::check[$\mathsf{q}[-a, -b, ab]$와 $\mathsf{q}[a, b, -ab]$도 언제나 동치인가?]
아닙니다. $k = \mathbb{R}$, $a = b = -1$이면 $\mathsf{q}[1, 1, 1]$과 $\mathsf{q}[-1, -1, -1]$이고, 앞의 값은 $0$ 이상, 뒤의 값은 $0$ 이하이므로 동치가 아닙니다. (라)는 (다)의 두 형식을 모두 $-1$배한 것이지 한쪽만 $-1$배한 것이 아닙니다.
:::
