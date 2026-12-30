---
title: 모든 삼차곡면은 직선을 품는다
title_en: Every Cubic Surface Contains a Line
aliases: [삼차곡면의 직선의 존재, 직선을 품는 삼차곡면, existence of a line on a cubic surface, lines on cubic surfaces]
kind: theorem
field: algebraic-geometry
msc: ["14J26", "14N05", "14M15"]
level: undergrad
summary: 대수적으로 닫힌 체 위의 삼차곡면은 매끄럽지 않아도 직선을 적어도 하나 품는다. 직선과 식을 함께 움직이는 다항사상의 야코비 행렬을 한 점에서 계산해 상이 조밀하다는 것을 보이고, 직선을 품는다는 것이 닫힌 조건이라는 사실과 합친다. 체의 표수는 무엇이어도 된다.
requires: [algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, homogeneous-ideal, projective-space-over-a-field, projective-algebraic-set, homogeneous-coordinate-ring, surfaces-containing-a-line, jacobian-and-algebraic-independence, substitution-in-several-variables, polynomial-map-between-algebraic-sets, dominant-maps-and-closed-embeddings, algebraic-set]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "26절 Exercise 2 (p.121)"
    checked: original
    note: "출처는 복소수체 위의 삼차곡면에 있는 직선의 개수로 27 이 기대된다는 것을 끌어내게 하고, 매끄러우면 실제로 27 개라고 적는다. 이 항목은 직선이 적어도 하나 있다는 것만 다루며, 매끄러움을 가정하지 않고 아무 표수에서 보인다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Exercise 10 의 풀이의 뒷부분 (p.53), Exercise 13 의 풀이 (p.55–56)"
    checked: original
    note: "출처의 Exercise 10 은 ℙⁿ 의 n차 초곡면의 점마다 그 점을 지나는 원뿔곡선이 있음을 보인다. 짝 전체와 초곡면 전체의 차원이 같다는 것과, 올 하나가 0차원이면 사영이 전사라는 것을 쓴다. 이 항목도 직선과 삼차곡면의 짝 전체를 곡면 쪽으로 사영한 상이 전체임을 보인다. 올의 차원 대신, 상이 닫혀 있다는 것과 한 점에서의 야코비 행렬로 얻은 조밀함을 쓴다. Exercise 13 의 풀이는 세제곱의 합을 둘씩 묶어 직선을 찾으며, '식을 묶어서 찾는 직선'의 방법이다."
  - ref: mckean-rational-lines-cubic-surfaces
    loc: "Theorem 1.1 (p.1)"
    checked: original
    note: "출처는 ℚ 위의 매끄러운 삼차곡면에서 ℚ 위의 직선의 수로 0 도 나온다는 세그레의 정리를 인용한다. '유리수체 위에서는 직선이 없는 삼차곡면이 있다'는 매끄럽지 않은 곡면으로 같은 현상을 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z, W]$가 부정원이 넷인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 표수는 무엇이어도 된다. $3$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체의 공간 $S_3$은 [[homogeneous-ideal|동차 아이디얼]]의 것이고, $\mathbb{P}^3(k)$와 직선은 [[projective-space-over-a-field|체 위의 사영공간]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이다. [[surfaces-containing-a-line|직선을 품는 곡면]]에서 $d = 3$으로 두고 $X_1, X_2, X_3, X_4$를 $X, Y, Z, W$로 읽는다. $\mathcal{F}_3$은 $\mathbf{Z}_{\mathbb{P}}(F)$가 직선을 포함하는 $[F] \in \mathbb{P}(S_3)$ 전체의 집합이다.

1. (직선이 있다) $F \in S_3$이고 $F \ne 0$이면 $\mathbf{Z}_{\mathbb{P}}(F)$에 포함되는 $\mathbb{P}^3(k)$의 직선이 있다.
2. (모든 삼차곡면) 곧 $\mathcal{F}_3 = \mathbb{P}(S_3)$이다.
:::

:::english
Let $k$ be an algebraically closed field and let $S = k[X, Y, Z, W]$ be a polynomial ring in four variables. The characteristic is arbitrary. The space $S_3$ of all homogeneous polynomials of degree $3$ is as in homogeneous ideals, $\mathbb{P}^3(k)$ and lines are as in projective space over a field, and $\mathbf{Z}_{\mathbb{P}}$ is as in projective algebraic sets and the Zariski topology. We put $d = 3$ in surfaces containing a line and read $X_1, X_2, X_3, X_4$ as $X, Y, Z, W$. The set $\mathcal{F}_3$ consists of all $[F] \in \mathbb{P}(S_3)$ such that $\mathbf{Z}_{\mathbb{P}}(F)$ contains a line.

1. (There is a line) If $F \in S_3$ and $F \ne 0$, then there is a line of $\mathbb{P}^3(k)$ contained in $\mathbf{Z}_{\mathbb{P}}(F)$.
2. (All cubic surfaces) That is, $\mathcal{F}_3 = \mathbb{P}(S_3)$.
:::

## 직관

직선 위에서 $0$이 되려면 $d$차 곡면은 조건을 $d + 1$개 만족해야 하고, 공간의 직선은 $4$개의 수로 움직입니다. $d = 3$이면 조건도 넷, 여유도 넷입니다. [[surfaces-containing-a-line|직선을 품는 곡면]]의 셈으로는 직선과 삼차곡면의 짝 전체의 차원과 삼차곡면 전체의 차원이 $19$로 같습니다. 그러면 삼차곡면마다 직선이 있을 것 같지만, 차원이 같다는 것만으로는 그렇게 말할 수 없습니다. 짝이 몇몇 곡면 위에 몰려 있을 수도 있기 때문입니다.

몰려 있지 않다는 것은 한 곳만 자세히 보면 알 수 있습니다. 직선 하나와 그것을 품는 곡면 하나를 잡고 둘을 조금씩 움직여 봅니다. 이때 곡면의 식이 모든 방향으로 움직일 수 있으면, 직선을 품는 곡면은 삼차곡면 전체에서 조밀합니다. 그런데 직선을 품는다는 것은 닫힌 조건입니다. 조밀하고 닫힌 것은 전체이므로 빠지는 곡면이 없습니다.

## 증명

:::idea
직선의 좌표 넷과, 직선 $Z = W = 0$ 위에서 $0$인 식의 계수 열여섯을 재료로 삼아 $k^{20}$에서 $S_3 = k^{20}$으로 가는 다항사상을 만든다. 값은 언제나 직선을 품는 식이다. $X^2Z + Y^2W$에서 야코비 행렬이 가역이므로 상은 조밀하다.
:::

:::hint
$G(X, Y, 0, 0) = 0$인 $G$의 $Z$ 자리에 $Z - aX - cY$를, $W$ 자리에 $W - bX - dY$를 대입한 식은 어느 직선 위에서 $0$인가요?
:::

:::hint
$X^2Z + Y^2W$에 이 대입을 하면 $a, b, c, d$는 $X^3$, $X^2Y$, $XY^2$, $Y^3$의 계수로 하나씩 나타납니다. $Z$나 $W$가 나타나는 나머지 단항식은 $G$를 움직여서 얻습니다.
:::

:::proof
$3$차 단항식은 모두 $20$개이고, 그 계수로 $S_3$을 $k^{20}$과 같은 것으로 본다. $Z$나 $W$가 나타나지 않는 것은 $X^3, X^2Y, XY^2, Y^3$의 넷이다. 나머지 $16$개를 기저로 갖는 부분공간을 $V_0$이라 하자. $G \in S_3$에 대하여 $G \in V_0$인 것은 정확히 $G(X, Y, 0, 0) = 0$일 때이다.

*다항사상.* 함수
$$
\Phi : k^4 \times V_0 \to S_3
$$
를
$$
\begin{aligned}
&\Phi(a, b, c, d, G) = G(X,\ Y, \\
&\quad Z - aX - cY,\ W - bX - dY)
\end{aligned}
$$
로 정하자. 동차다항식에 $1$차 동차다항식을 대입한 것이므로 값은 $S_3$의 원소이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)). $\Phi$의 $20$개의 좌표는 $a, b, c, d$와 $G$의 계수 $16$개의 다항식이므로, $\Phi$는 $k^{20}$에서 $k^{20}$으로 가는 [[polynomial-map-between-algebraic-sets|다항사상]]이다.

*값은 직선을 품는다.* $u = (1, 0, a, b)$와 $u' = (0, 1, c, d)$는 일차독립이다. $x, y \in k$이면 $xu + yu' = (x, y, ax + cy, bx + dy)$이므로, [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (ii)에 의해 $\Phi(a, b, c, d, G)$의 $xu + yu'$에서의 값은 $G(x, y, 0, 0) = 0$이다. 따라서 이 값은 $0$이거나, 직선 $\mathbb{P}(\operatorname{span}_k(u, u'))$을 포함하는 $\mathbf{Z}_{\mathbb{P}}(F)$의 식 $F$이다. 어느 쪽이든 직선을 품는 곡면의 (2)의 (ii)의 집합 $\operatorname{Cone}(\mathcal{F}_3)$에 속한다. 원뿔 $\operatorname{Cone}$은 [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 것이고, $\mathcal{F}_3$의 점의 대표 전체에 $0$을 더한 것이다.

*한 점에서의 야코비 행렬.* $F_0 = X^2Z + Y^2W \in V_0$이라 하고, 점 $r = (0, 0, 0, 0, F_0)$과 방향 $v = (a, b, c, d, G) \in k^4 \times V_0$을 잡자. 부정원 $T$를 더해 계산하면
$$
\begin{aligned}
&\Phi(r + vT) \\
&\ = X^2(Z - aTX - cTY) \\
&\quad + Y^2(W - bTX - dTY) \\
&\quad + T\,G(X, Y, Z - aTX - cTY, \\
&\qquad\qquad W - bTX - dTY)
\end{aligned}
$$
이고, $T$의 계수는
$$
\begin{aligned}
&G - aX^3 - cX^2Y \\
&\quad - bXY^2 - dY^3
\end{aligned}
$$
이다. $G$는 $V_0$의 원소를 모두 거치고 $a, b, c, d$는 $k$의 원소를 모두 거치므로, $v$에 이 계수를 대응시키는 함수 $k^{20} \to S_3$은 전사이다. [[jacobian-and-algebraic-independence|야코비 행렬과 대수적 독립]]의 (2)의 (i)에 의해 이 함수는 $r$에서의 $\Phi$의 야코비 행렬을 곱하는 함수이고, (2)의 (ii)에 의해 그 행들은 일차독립이다. 같은 항목의 (3)에 의해 $\Phi$의 [[dominant-maps-and-closed-embeddings|상은]] $S_3 = k^{20}$에서 조밀하다.

*닫힌집합.* 직선을 품는 곡면의 (2)의 (ii)에 의해 $\operatorname{Cone}(\mathcal{F}_3)$은 $S_3 = k^{20}$의 [[algebraic-set|대수적 집합]], 곧 닫힌집합이다. 이것이 조밀한 집합인 $\Phi$의 상을 포함하므로 $\operatorname{Cone}(\mathcal{F}_3) = S_3$이다. 그러므로 $0$이 아닌 모든 $F \in S_3$에서 $\mathbf{Z}_{\mathbb{P}}(F)$는 직선을 포함한다. 이것이 (1)이고, (2)는 같은 말이다.
:::

## 예시와 반례

:::example[계산에 쓴 곡면의 직선]
$F_0 = X^2Z + Y^2W$의 곡면은 직선 $Z = W = 0$을 품습니다. 이 곡면에는 직선 $X = Y = 0$도 있고, 이 직선 위에서는 $F_0$의 편도함수 $2XZ$, $2YW$, $X^2$, $Y^2$이 모두 $0$입니다. 증명에 쓴 곡면이 매끄러울 필요는 없었습니다. 필요한 것은 그 점에서 야코비 행렬이 가역이라는 것뿐입니다.
:::

:::example[식을 묶어서 찾는 직선]
$F = X^3 + Y^3 + Z^3 + W^3$은 $X^3 + Y^3$과 $Z^3 + W^3$으로 나누어 보면 됩니다. $X + Y$는 앞의 것을, $Z + W$는 뒤의 것을 나누므로 직선 $X + Y = Z + W = 0$이 곡면에 들어 있습니다. 정리는 이렇게 묶이지 않는 식에서도 직선이 있다고 말하지만, 그 직선을 찾는 방법을 주지는 않습니다.
:::

:::counterexample[유리수체 위에서는 직선이 없는 삼차곡면이 있다]
$k$가 대수적으로 닫혀 있다는 조건을 뺄 수 없습니다. $\mathbb{Q}$ 위에서 $F = X^3 + 2Y^3 + 4Z^3$을 봅시다. $F(x, y, z, w) = 0$인 유리수 해에서 $x, y, z$가 모두 $0$은 아니라면, 분모를 없애고 공약수로 나누어 $x, y, z$가 정수이고 셋의 공약수가 $1$과 $-1$뿐이라고 해도 됩니다. $x^3 = -2y^3 - 4z^3$이므로 $x$는 짝수입니다. $x = 2x'$을 넣고 $2$로 나누면 $4x'^3 + y^3 + 2z^3 = 0$이므로 $y$도 짝수이고, 같은 방법으로 $z$도 짝수입니다. 이것은 모순입니다. 그래서 $\mathbb{P}^3(\mathbb{Q})$에서 $\mathbf{Z}_{\mathbb{P}}(F)$는 점 $[0 : 0 : 0 : 1]$ 하나이고, 직선을 품지 않습니다.
:::

:::counterexample[차원이 같은 것만으로는 상이 조밀하지 않다]
$(x, y)$를 $(x, 0)$으로 보내는 다항사상 $k^2 \to k^2$은 두 쪽의 차원이 같지만 상이 조밀하지 않습니다. 이 사상의 야코비 행렬에는 어디에서나 영행이 있습니다. 짝 전체와 삼차곡면 전체의 차원이 $19$로 같다는 것에 더해 야코비 행렬을 계산한 까닭이 이것입니다.
:::

## 확인 질문

:::check[상이 조밀하다는 것만 알면 모든 삼차곡면에 직선이 있다고 할 수 있나?]
아직 아닙니다. 조밀한 집합에서도 점이 빠질 수 있습니다. 직선을 품는 식 전체가 닫힌집합이라는 것을 함께 써야 빠지는 식이 없다는 결론이 나옵니다. 닫힌집합이라는 것은 그라스만 다양체가 사영 다양체라는 데에서 왔습니다.
:::

:::check[야코비 행렬을 G 가 영다항식인 점에서 계산하면 어떻게 되나?]
$a, b, c, d$도 모두 $0$인 점에서는 $\Phi(vT) = T\,G(\dots)$이므로 $T$의 계수가 $G$입니다. 이것은 $V_0$의 원소만 거치고 $X^3$ 같은 단항식은 얻지 못합니다. 전사가 아니므로 이 점에서는 아무 결론도 나오지 않습니다. 야코비 행렬의 행이 일차독립인 점은 하나만 찾으면 되지만, 아무 점이나 되는 것은 아닙니다.
:::
