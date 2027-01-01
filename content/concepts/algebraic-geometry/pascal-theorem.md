---
title: 파스칼 정리와 그 역
title_en: Pascal's Theorem and Its Converse
aliases: [파스칼의 정리, 파스칼 직선, 브라이켄리지–매클로린 정리, Pascal theorem, mystic hexagram, Braikenridge–Maclaurin theorem, hexagon inscribed in a conic]
kind: theorem
field: algebraic-geometry
msc: ["51N15", "14N05"]
level: undergrad
summary: 기약 이차곡선 위의 여섯 점을 차례로 이은 육각형에서 마주 보는 변의 세 교점은 한 직선 위에 있다. 거꾸로 어느 셋도 한 직선 위에 있지 않은 여섯 점에서 그 세 교점이 한 직선 위에 있으면 여섯 점은 기약 이차곡선 위에 있다. 변 셋씩의 식을 곱한 두 삼차식을 비교해 아무 체에서나 증명한다.
requires: [field, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, lines-in-the-projective-plane, binary-forms, plane-algebraic-curve, line-and-plane-curve, pappus-theorem, parametrization-of-a-conic]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "1절 Introduction, Theorem 2, p.2, Theorem 3 과 그 앞뒤의 문단, p.4; 5절 Further Reading and Exercises, Exercise 16의 1, p.22"
    checked: original
    note: "출처는 파스칼 정리와, 세 직선이 다른 세 직선과 아홉 점에서 만나고 그 가운데 셋이 한 직선 위에 있으면 나머지 여섯이 이차곡선 위에 있다는 브라이켄리지–매클로린 정리를 진술한다. 진술 (1)과 (3)에 해당한다. (3)은 점이 아홉 개라는 가정 대신 여섯 점 가운데 어느 셋도 한 직선 위에 있지 않다고 가정하고, 곡선이 기약이라는 것까지 말한다. '역사와 맥락'은 이 두 자리에서 온 것이다. 원에 내접하는 정육각형에서 마주 보는 변이 평행하다는 예도 p.4 에 있고, '직관'이 이것을 쓴다. Exercise 16의 1 은 이때 세 교점이 놓이는 직선이 무엇인지 묻는다. 그 답도 '직관'에 있다."
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, Theorem 8 앞의 두 문단, p.12"
    checked: original
    note: "출처는 변 셋씩으로 만든 두 삼차곡선에 '8 ⇒ 9 Theorem'(여덟 점을 지나는 삼차곡선이 아홉째 점을 지난다)을 써서 두 정리를 이끌어 낸다. 이 항목은 이차곡선의 매개식과 직선의 매개식으로 두 삼차식을 직접 비교한다."
  - ref: ciliberto-miranda-pascal
    loc: "1.1절 The case d = 2, Theorem 1, p.2, 그 증명과 뒤의 문단, p.3"
    checked: original
    note: "출처는 어느 셋도 한 직선 위에 있지 않은 여섯 점에 대하여 기약 이차곡선 위에 있다는 것과 세 교점이 한 직선 위에 있다는 것이 동치라고 진술한다. 진술 (1)과 (3)을 합친 것이고, 변과 교점의 번호 붙이기도 같다. 증명은 두 행렬식이 같은 다항식이라는 기호 계산이며, 이 항목의 증명과 다르다. 점이 두 직선 위에 셋씩 있는 경우가 파포스 정리라는 말도 증명 뒤에 있고, '직관'이 이것을 자세히 적는다."
  - ref: chen-napkin
    loc: "Bonus: Bézout's theorem 장의 Applications 절, Pascal's theorem, tex/alg-geom/bezout.tex:452–517"
    checked: original
    note: "출처는 복소수 위에서 두 삼차식의 일차결합이 이차곡선의 일곱째 점을 지나게 잡고, 베주 정리로 그 일차결합이 이차곡선과 직선의 식의 곱이라는 것을 얻는다. 두 삼차식의 일차결합에서 이차곡선의 식을 떼어 낸다는 생각이 (1)의 증명과 같다. 이 항목은 매개식의 여섯 영점이 같다는 것으로 일차결합을 정하므로 일곱째 점이 필요 없고, 원소가 다섯 개인 체에서도 된다."
  - ref: katz-curves-in-cages
    loc: "2절 Pascal's Mystic Hexagram, Theorem 2.1, p.2"
    checked: original
    note: "출처는 육각형의 변을 번갈아 두 색으로 칠하고, 세 교점이 'Generically' 여섯 꼭짓점과 다르며 한 직선 위에 있다고 진술한다. 진술 (1)은 이차곡선이 기약일 때 세 교점이 곡선 위에 있지 않다는 것까지 증명한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선, 직선 $PQ$, "한 직선 위에 있다"는 [[lines-in-the-projective-plane|사영평면의 직선]], 기약과 "위에 있다"는 [[plane-algebraic-curve|사영평면의 대수곡선]], 이차곡선은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 것이다.

**육각형의 변과 마주 보는 변의 교점.** $P_1, \dots, P_6$이 $\mathbb{P}^2(k)$의 서로 다른 여섯 점이라 하자. 이 단원에서 $1$부터 $6$까지의 번호에 수를 더해 $6$을 넘으면 $6$을 뺀다. 예컨대 $P_7 = P_1$이다. $1 \le i \le 6$에 대하여 직선 $P_iP_{i+1}$을 $\ell_i$로 쓴다. $\ell_i$와 $\ell_{i+3}$을 **마주 보는 변**이라 한다. $j \in \{1, 2, 3\}$이고 $\ell_j \ne \ell_{j+3}$일 때 두 직선의 교점을 $Q_j$로 쓴다.

다음이 성립한다.

1. (파스칼 정리) 서로 다른 여섯 점 $P_1, \dots, P_6$이 기약 이차곡선 $C$ 위에 있으면, 여섯 직선 $\ell_1, \dots, \ell_6$은 서로 다르고, $Q_1, Q_2, Q_3$은 서로 다르며 $C$ 위에 있지 않고 한 직선 위에 있다.
2. (여섯 점이 있을 조건) $C$가 기약 이차곡선이고 $C$ 위에 서로 다른 점이 둘 이상 있다고 하자. $C$ 위에 서로 다른 점이 여섯 이상 있는 것은 정확히 $k$의 원소가 다섯 이상일 때이다.
3. (파스칼 정리의 역, 브라이켄리지–매클로린 정리) 서로 다른 여섯 점 $P_1, \dots, P_6$ 가운데 어느 셋도 한 직선 위에 있지 않다고 하자. 그러면 $\ell_1, \dots, \ell_6$은 서로 다르고 $Q_1, Q_2, Q_3$도 서로 다르다. $Q_1, Q_2, Q_3$이 한 직선 위에 있으면 $P_1, \dots, P_6$을 모두 지나는 기약 이차곡선이 있다.
:::

:::english
Let $k$ be a field. $\mathbb{P}^2(k)$ is that of the entry on the projective plane over a field; lines, the line $PQ$ and "lie on one line" are those of the entry on lines in the projective plane; irreducible curves and "lie on" are those of the entry on algebraic curves in the projective plane, and conics are those of the entry on the parametrization of an irreducible conic.

**Sides of a hexagon and intersections of opposite sides.** Let $P_1, \dots, P_6$ be six distinct points of $\mathbb{P}^2(k)$. In this unit, when a number is added to an index from $1$ to $6$ and the result exceeds $6$, we subtract $6$. For example, $P_7 = P_1$. For $1 \le i \le 6$ we write $\ell_i$ for the line $P_iP_{i+1}$. We call $\ell_i$ and $\ell_{i+3}$ **opposite sides**. For $j \in \{1, 2, 3\}$ with $\ell_j \ne \ell_{j+3}$ we write $Q_j$ for the intersection point of the two lines.

The following hold.

1. (Pascal's theorem) If six distinct points $P_1, \dots, P_6$ lie on an irreducible conic $C$, then the six lines $\ell_1, \dots, \ell_6$ are distinct, and $Q_1, Q_2, Q_3$ are distinct, do not lie on $C$, and lie on one line.
2. (When six points exist) Let $C$ be an irreducible conic on which there are at least two distinct points. There are at least six distinct points on $C$ exactly when $k$ has at least five elements.
3. (Converse of Pascal's theorem, the Braikenridge–Maclaurin theorem) Suppose that no three of six distinct points $P_1, \dots, P_6$ lie on one line. Then $\ell_1, \dots, \ell_6$ are distinct and so are $Q_1, Q_2, Q_3$. If $Q_1, Q_2, Q_3$ lie on one line, there is an irreducible conic that passes through all of $P_1, \dots, P_6$.
:::

## 직관

원에 내접하는 정육각형을 떠올려 봅시다. 마주 보는 두 변은 평행하므로 세 교점은 모두 무한원점이고, 무한원직선 위에 있습니다. 파스칼 정리는 이 일이 정육각형만의 것이 아니라고 말합니다. 이차곡선 위에 여섯 점을 아무렇게나 잡고 아무 차례로나 이어도 됩니다. 변이 서로 엇갈려 육각형처럼 보이지 않아도 괜찮습니다.

증명은 변을 번갈아 두 묶음으로 나누고, 묶음마다 세 직선의 식을 곱해 삼차식 둘을 만듭니다. 꼭짓점마다 두 묶음의 변이 하나씩 지나므로 두 삼차식은 여섯 꼭짓점에서 모두 $0$입니다. 이차곡선의 매개식을 넣으면 둘 다 영점이 같은 육차식이 되어 상수배만 다릅니다. 그래서 두 삼차식의 알맞은 일차결합은 이차곡선의 식으로 나누어떨어지고, 몫으로 일차식이 남습니다. 이 일차식이 세 교점을 지나는 직선의 식입니다.

여섯 점이 서로 다르다는 가정은 변이 정해진다는 것과, 매개식에서 서로 다른 영점 여섯 개를 얻는 데에 쓰입니다. 곡선이 기약이라는 가정은 매개식이 있다는 것과, 어느 세 점도 한 직선 위에 있지 않아 $Q_j$가 곡선 밖에 놓인다는 데에 쓰입니다. 이차곡선이 서로 다른 두 직선이고 점들이 두 직선에 번갈아 놓이면 같은 결론이 [[pappus-theorem|파포스 정리]]입니다. $\ell$ 위의 $A_1, A_2, A_3$과 $m$ 위의 $B_1, B_2, B_3$을 $A_1, B_2, A_3, B_1, A_2, B_3$의 차례로 이으면 마주 보는 변의 세 교점이 그 정리의 $C_3, C_1, C_2$가 됩니다.

:::figure{name="pascal-theorem" alt="타원 위의 여섯 점을 P₁부터 P₆까지 차례로 이은, 변이 서로 엇갈리는 육각형. 마주 보는 변의 교점 Q₁, Q₂, Q₃이 굵은 직선 하나 위에 있다."}
$P_1$과 $P_5$를 타원 위에서 옮겨도 마주 보는 변의 세 교점 $Q_1$, $Q_2$, $Q_3$은 한 직선 위에 있습니다. 마주 보는 두 변은 같은 색이고, 점선은 변을 늘인 것입니다. 두 점이 겹치면 가정에서 벗어납니다.
:::

## 증명

:::idea
변의 식을 하나씩 건너 곱한 두 삼차식을 비교한다. (1)에서는 이차곡선으로, (3)에서는 $Q_1, Q_2, Q_3$을 지나는 직선으로 제한하면 둘의 영점이 같아 상수배가 된다. 그 상수로 만든 일차결합에서 (1)은 이차곡선의 식을, (3)은 직선의 식을 떼어 내고 남은 인수를 읽는다.
:::

:::hint
$\ell_1, \ell_3, \ell_5$를 한 묶음, $\ell_2, \ell_4, \ell_6$을 다른 묶음으로 하면 점 $P_i$는 각 묶음의 직선 몇 개 위에 있습니까? 점 $Q_j$는 어떻습니까?
:::

:::hint
(3)에서 $P_i$가 $Q_1, Q_2, Q_3$을 지나는 직선 위에 있다면 $P_i$는 어떤 $Q_j$와 같아야 합니까?
:::

:::proof
$\ell_i$의 식을 $L_i$라 하고 $F = L_1L_3L_5$, $F' = L_2L_4L_6$이라 하자. 둘은 $0$이 아닌 $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]]이다.

**공통으로 쓸 사실.** 서로 다른 여섯 점 $P_1, \dots, P_6$ 가운데 어느 셋도 한 직선 위에 있지 않다고 하자.

- (a) $\ell_i$ 위에 있는 여섯 점은 $P_i$와 $P_{i+1}$뿐이다. 따라서 $\ell_1, \dots, \ell_6$은 서로 다르다.
- (b) $\ell_i$와 $\ell_{i+1}$의 교점은 $P_{i+1}$이고, $P_{i+1}$은 $\ell_{i+3}$과 $\ell_{i+4}$ 위에 있지 않다. (a)에 의해 $\ell_{i+3}$ 위의 점은 $P_{i+3}, P_{i+4}$이고 $\ell_{i+4}$ 위의 점은 $P_{i+4}, P_{i+5}$이기 때문이다.
- (c) $\ell_{j+3}$과 $\ell_j$의 교점을 $j = 4, 5, 6$일 때에도 $Q_j$로 쓰면 $Q_j = Q_{j+3}$이고, $Q_i$와 $Q_{i+1}$은 언제나 다르다. 같다면 이 점은 $\ell_i$와 $\ell_{i+1}$ 위에 있으므로 $P_{i+1}$이고 $\ell_{i+3}$ 위에도 있어 (b)와 어긋난다. $Q_1$과 $Q_2$, $Q_2$와 $Q_3$, $Q_3$과 $Q_4 = Q_1$이 다르므로 $Q_1, Q_2, Q_3$은 서로 다르다.
- (d) $\mu \in k$, $\mu \ne 0$이면 $F - \mu F' \ne 0$이다. $F = \mu F'$이면 $L_1 \mid L_2L_4L_6$이고, [[plane-algebraic-curve|사영평면의 대수곡선]]의 (3)의 (ii)의 유일성에 의해 $L_1$은 $L_2, L_4, L_6$ 가운데 하나의 상수배이다. 이것은 (a)와 어긋난다.

**(1)의 증명.** $C$ 위에 점이 둘 이상 있으므로 기약 이차곡선의 매개화의 (4)에 의해 $C$를 매개화하는 $M \in GL_3(k)$가 있다. 그 항목의 (3)의 (ii)에 의해 $C$ 위의 서로 다른 세 점은 한 직선 위에 있지 않으므로 (a)–(d)를 쓸 수 있다. 직선 위에 있는 $C$의 점은 많아야 둘이므로 $\ell_i$ 위에 있는 $C$의 점은 $P_i$와 $P_{i+1}$뿐이다. $\{P_j, P_{j+1}\}$과 $\{P_{j+3}, P_{j+4}\}$에는 공통인 점이 없으므로 $Q_j$는 $C$ 위에 있지 않다.

같은 항목의 (3)의 (i)에 의해 $P_i = \varphi_M(p_i)$인 $p_i \in \mathbb{P}^1(k)$가 있고 $p_1, \dots, p_6$은 서로 다르다. [[binary-forms|부정원이 둘인 동차다항식의 영점]]의 일차식을 $\lambda_i = \lambda_{p_i}$로 줄여 쓰고 $\lambda_7 = \lambda_1$이라 하자. 기약 이차곡선의 매개화의 (5)의 (iv)에 의해 $\theta_M(L_i) = a_i\lambda_i\lambda_{i+1}$이고 $a_i \ne 0$인 $a_i \in k$가 있다. $\theta_M$은 환 준동형이므로
$$
\begin{aligned}
\theta_M(F) &= a_1a_3a_5\,\lambda_1\lambda_2 \cdots \lambda_6, \\
\theta_M(F') &= a_2a_4a_6\,\lambda_1\lambda_2 \cdots \lambda_6
\end{aligned}
$$
이다. $\mu = a_1a_3a_5(a_2a_4a_6)^{-1}$이라 하면 $\mu \ne 0$이고 $\theta_M(F - \mu F') = 0$이다. 같은 항목의 (5)의 (ii)에 의해 $C \mid F - \mu F'$이다. (d)에 의해 $F - \mu F'$은 $0$이 아닌 $3$차 동차다항식이므로 $F - \mu F' = CL$이고 $L$은 $1$차 동차다항식, 곧 직선의 식이다. $j$와 $j + 3$은 하나가 홀수이고 하나가 짝수이므로 $F(Q_j) = F'(Q_j) = 0$이다. $C(Q_j) \ne 0$이므로 $L(Q_j) = 0$이다. 따라서 $Q_1, Q_2, Q_3$은 $L$이 정하는 직선 위에 있다.

**(2)의 증명.** 기약 이차곡선의 매개화의 (4)와 (3)의 (i)에 의해, $k$가 유한집합이면 $C$ 위의 점은 $|k| + 1$개이고, 유한집합이 아니면 $C$ 위의 점 전체도 유한집합이 아니다. $|k| + 1 \ge 6$인 것은 $|k| \ge 5$인 것이다.

**(3)의 증명.** 앞의 두 결론은 (a)와 (c)이다. $Q_1, Q_2, Q_3$이 직선 $\ell$ 위에 있다고 하고 $\ell$의 식을 $L$이라 하자. (c)처럼 $Q_{j+3} = Q_j$로 쓰면 모든 $i$에서 $Q_i$는 $\ell$, $\ell_i$, $\ell_{i+3}$ 위에 있다.

먼저 $\ell$은 어느 $\ell_i$와도 다르다. $\ell = \ell_i$이면 $Q_{i+1}$은 $\ell_i$와 $\ell_{i+1}$ 위에 있으므로 $P_{i+1}$이고, $\ell_{i+4}$ 위에도 있어 (b)와 어긋난다. 따라서 $\ell$과 $\ell_i$의 교점은 $Q_i$ 하나이다. 또 어느 $P_i$도 $\ell$ 위에 있지 않다. $P_i$가 $\ell$ 위에 있으면 $P_i$는 $\ell$과 $\ell_i$의 교점 $Q_i$이고 $\ell_{i+3}$ 위에 있는데, (a)에 의해 $\ell_{i+3}$ 위의 여섯 점은 $P_{i+3}$과 $P_{i+4}$뿐이므로 모순이다.

$\ell$이 $\ell_i$들과 다르므로 (d)에서와 같은 유일성에 의해 $L \nmid F$이고 $L \nmid F'$이다. $\ell$ 위의 서로 다른 세 점 $Q_1, Q_2, Q_3$에서 $F$와 $F'$은 모두 $0$이고 두 다항식의 차수는 $3$이다. [[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (i), (ii)에 의해 세 점에서의 $\ell$ 위의 중복도는 $F$와 $F'$ 모두 $1$이고, (6)에 의해 $L \mid F - \mu F'$인 $\mu \in k$, $\mu \ne 0$이 있다. (d)에 의해 $F - \mu F' \ne 0$이므로 $F - \mu F' = LC$이고 $C$는 $0$이 아닌 $2$차 동차다항식, 곧 이차곡선이다. $P_i$는 $\ell_{i-1}$과 $\ell_i$ 위에 있고($\ell_0 = \ell_6$으로 쓴다) 번호의 홀짝이 다르므로 $F(P_i) = F'(P_i) = 0$이다. $L(P_i) \ne 0$이므로 $C(P_i) = 0$이다. $C$가 기약이 아니면 사영평면의 대수곡선의 (3)에 의해 여섯 점은 두 직선 위에 나뉘어 있고, 한 직선 위에 셋 이상이 있어 가정과 어긋난다. 따라서 $C$는 기약이다.
:::

## 예시와 반례

:::example[포물선 위의 여섯 점]
$\mathbb{P}^2(\mathbb{Q})$의 좌표평면에서 포물선 $x = y^2$ 위에 $P_1 = (0, 0)$, $P_2 = (1, -1)$, $P_3 = (4, -2)$, $P_4 = (1, 1)$, $P_5 = (4, 2)$, $P_6 = (9, 3)$을 잡습니다. $y$좌표가 $a$, $b$인 두 점을 지나는 직선은 $x - (a + b)y + ab = 0$입니다.

- $\ell_1$은 $x + y = 0$, $\ell_4$는 $x - 3y + 2 = 0$이고 $Q_1 = (-\tfrac{1}{2}, \tfrac{1}{2})$입니다.
- $\ell_2$는 $x + 3y + 2 = 0$, $\ell_5$는 $x - 5y + 6 = 0$이고 $Q_2 = (-\tfrac{7}{2}, \tfrac{1}{2})$입니다.
- $\ell_3$은 $x + y - 2 = 0$, $\ell_6$은 $x - 3y = 0$이고 $Q_3 = (\tfrac{3}{2}, \tfrac{1}{2})$입니다.

세 교점은 모두 직선 $y = \tfrac{1}{2}$ 위에 있습니다.
:::

:::example[원소가 다섯 개인 체의 육각형]
$k = \mathbb{Z}_5$이면 $XZ - Y^2$ 위의 점은 꼭 여섯입니다. 원소를 $0, 1, 2, 3, 4$로 줄여 쓰고, $P_1 = [1 : 0 : 0]$과 좌표평면의 점 $(0, 0)$, $(1, 1)$, $(4, 2)$, $(4, 3)$, $(1, 4)$를 이 차례로 $P_2, \dots, P_6$이라 합시다. $\ell_1$은 $y = 0$, $\ell_4$는 $x = 4$이고 $Q_1 = (4, 0)$입니다. $\ell_2$는 $x = y$, $\ell_5$는 $x + 3y + 2 = 0$이고 $Q_2 = (2, 2)$입니다. $\ell_3$은 $x + 2y + 2 = 0$, $\ell_6$은 $y = 4$이고 $Q_3 = (0, 4)$입니다. 세 점은 직선 $x + y = 4$ 위에 있습니다.
:::

:::counterexample[이차곡선에서 벗어난 점 하나]
첫 예에서 $P_6$만 $(0, 3)$으로 바꿉시다. 여섯 점 가운데 어느 셋도 한 직선 위에 있지 않습니다. $Q_1$은 그대로 $(-\tfrac{1}{2}, \tfrac{1}{2})$입니다. $\ell_5$는 $x + 4y = 12$가 되어 $Q_2 = (-44, 14)$이고, $\ell_6$은 $x = 0$이 되어 $Q_3 = (0, 2)$입니다. $Q_1$과 $Q_3$을 지나는 직선은 $y = 3x + 2$이고 $3 \cdot (-44) + 2 \ne 14$이므로 세 교점은 한 직선 위에 있지 않습니다. (1)에 의해 이 여섯 점을 지나는 기약 이차곡선은 없습니다.
:::

## 역사와 맥락

파포스 정리는 4세기의 것이고, 1639년에 열여섯 살이던 블레즈 파스칼이 두 직선을 원뿔을 자른 곡선으로 바꾸어 넓혔습니다. 역은 윌리엄 브라이켄리지와 콜린 매클로린의 이름으로 부르기도 합니다. 두 사람은 서로 아는 사이였고 각자 이 결과에 이른 것으로 보이며, 주고받은 편지에는 누가 먼저인지를 두고 다툰 내용이 있습니다.

## 확인 질문

:::check[같은 여섯 점을 다른 차례로 이으면 $Q_1, Q_2, Q_3$이 놓이는 직선도 달라질 수 있습니까?]
달라질 수 있습니다. 첫 예의 포물선 위의 여섯 점을 $y$좌표가 $0, -1, 1, 2, 3, -2$인 차례로 이으면 세 교점은 $(-1, 1)$, $(1, -5)$, $(-\tfrac{4}{5}, \tfrac{2}{5})$이고 직선 $3x + y + 2 = 0$ 위에 있습니다. 여섯 점을 늘어놓는 방법은 $720$가지이고, 시작하는 점과 도는 방향만 다른 $12$가지는 같은 육각형을 줍니다. 따라서 기약 이차곡선 위의 여섯 점에서 이렇게 얻는 직선은 많아야 $60$개입니다.
:::

:::check[(3)에서 어느 셋도 한 직선 위에 있지 않다는 가정을 빼고, 여섯 점이 서로 다르고 $\ell_j \ne \ell_{j+3}$이라고만 하면 어떻게 됩니까?]
결론이 깨질 수 있습니다. 파포스 정리의 두 직선 위에 점 여섯 개를 번갈아 잡으면 세 교점은 한 직선 위에 있지만, 여섯 점을 지나는 기약 이차곡선은 없습니다. 기약 이차곡선 위에서는 세 점이 한 직선 위에 있을 수 없기 때문입니다. 이때 여섯 점을 지나는 이차곡선은 두 직선의 식의 곱입니다.
:::
