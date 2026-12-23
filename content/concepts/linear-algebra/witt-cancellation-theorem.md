---
title: 비트의 소거 정리
title_en: Witt's Cancellation Theorem
aliases: [비트 소거, 이차형식의 소거 정리, Witt cancellation, cancellation theorem for quadratic forms]
kind: theorem
field: linear-algebra
msc: ["11E04", "11E81", "15A63"]
level: undergrad
summary: 계수가 모두 0 이 아닌 두 대각형이 동치이고 첫 계수가 같으면, 첫 계수를 지운 두 대각형도 동치이다. 변수 하나에 나머지 변수의 일차식을 대입하여 양변에서 같은 항이 지워지게 하는 방법으로 증명한다. 여러 계수를 한꺼번에 지우는 꼴과 부분공간으로 말한 꼴도 얻는다.
proof: full
requires: [field, characteristic-of-a-ring, dimension-over-a-field, span-and-independence-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, determinant-over-a-field, mathematical-induction, quadratic-form-over-a-field, equivalent-quadratic-forms, nondegenerate-quadratic-form, orthogonality-for-a-quadratic-form, diagonalization-of-quadratic-forms, quadratic-form-over-a-field-examples, represented-values-and-isotropy, sqrt2-is-irrational]
sources:
  - ref: chebolu-et-al-witt-cancellation
    loc: "2절 Witt Cancellation: algebraic approach, Theorem 2.1 과 증명, Remark 2.2, p.3–5; 3절 Witt Cancellation: geometric approach, Theorem 3.1, Lemma 3.2, p.5–6; 4절 A comparision between the algebraic and geometric approaches, p.6–8"
    checked: original
    note: "Theorem 2.1 이 (1)이고, 이 항목의 증명은 그 증명의 길을 따른다. 출처는 z₁ 의 부호를 바꾸어 m₁₁ 이 1 이 아니게 하고 x₁ = y/(1 − m₁₁)을 대입한다. 출처의 증명은 남은 변수 바꾸기의 행렬을 N 이라고만 하고, 그 성분은 4절(p.8)에서 적는다. Theorem 3.1 은 같은 정리를 한 공간의 두 직교 기저로 말하고 반사로 증명한다. 4절은 대입으로 얻는 변수 바꾸기가 그 반사와 같은 것임을 보인다."
  - ref: schulze-pillot-quadratic-forms
    loc: "1.4절 Witt’s Theorems and the Witt Group, Theorem 1.41, Corollary 1.42, p.14–15"
    checked: original
    note: "Corollary 1.42 는 한 공간을 두 가지로 쪼갠 꼴의 소거 정리로 (3)에 해당한다. 출처는 떼어 내는 두 조각이 비퇴화인 것만 가정하고 전체 공간은 퇴화해도 되며, 이 항목의 (3)은 전체도 비퇴화인 경우이다. 출처는 부분공간 사이의 동형사상을 전체로 넓히는 Theorem 1.41 에서 이것을 끌어낸다."
  - ref: tau-ceti-quadratic-forms
    loc: "equivalent_weightedSumSquares_tail_of_head_eq, WittChain.lean:143–163"
    checked: original
    note: "첫 계수가 같은 두 대각형에서 첫 계수를 지우는 정리로 (1)과 같은 진술이다. 출처는 남는 길이가 0 이나 1 이어도 된다고 적는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1절 Classification of quadratic forms over Q in dimension 2, Proposition 6, p.6–7"
    checked: original
    note: "예시 '소거로 동치가 아님을 보이기' 가 소거한 뒤에 견주는 두 이차형식은 Proposition 6 에서 소수가 3 인 경우이고, 반례 '앞 계수가 동치가 아닌 경우' 의 두 이차형식은 소수가 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. 유한차원은 [[dimension-over-a-field|체 위의 차원]], 이차형식과 제한 $q|_W$는 [[quadratic-form-over-a-field|체 위의 이차형식]], 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 비퇴화는 [[nondegenerate-quadratic-form|비퇴화 이차형식]], $\operatorname{Orth}_q(W)$는 [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. 다음이 성립한다.

1. (계수 하나) $n \ge 2$이고 $a$, $a_2, \dots, a_n$, $b_2, \dots, b_n \in F^{\times}$라 하자. $\mathsf{q}[a, a_2, \dots, a_n]$과 $\mathsf{q}[a, b_2, \dots, b_n]$이 동치이면 $\mathsf{q}[a_2, \dots, a_n]$과 $\mathsf{q}[b_2, \dots, b_n]$은 동치이다.
2. (계수 여럿) $r, m \ge 1$이고 $a_1, \dots, a_r$, $a'_1, \dots, a'_r$, $c_1, \dots, c_m$, $c'_1, \dots, c'_m \in F^{\times}$이며 $\mathsf{q}[a_1, \dots, a_r]$과 $\mathsf{q}[a'_1, \dots, a'_r]$이 동치라 하자. $\mathsf{q}[a_1, \dots, a_r, c_1, \dots, c_m]$과 $\mathsf{q}[a'_1, \dots, a'_r, c'_1, \dots, c'_m]$이 동치인 것은 정확히 $\mathsf{q}[c_1, \dots, c_m]$과 $\mathsf{q}[c'_1, \dots, c'_m]$이 동치일 때이다. 특히 모든 $k$에서 $a_k = a'_k$일 때 그렇다.
3. (부분공간) $V$, $V'$이 $F$ 위의 유한차원 벡터공간이고 $q$는 $V$ 위의, $q'$은 $V'$ 위의 비퇴화 이차형식이며 $q$와 $q'$이 동치라 하자. $W$는 $V$의, $W'$은 $V'$의 [[span-and-independence-over-a-field|부분공간]]이고 $q|_W$와 $q'|_{W'}$은 비퇴화이며 서로 동치라 하자. 그러면 $q$를 $\operatorname{Orth}_q(W)$로 제한한 것과 $q'$을 $\operatorname{Orth}_{q'}(W')$으로 제한한 것은 동치이다. 특히 $v \in V$, $v' \in V'$이고 $q(v) = q'(v') \ne 0$이면 $W = \operatorname{span}_F(v)$, $W' = \operatorname{span}_F(v')$에 대하여 그렇다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. The following hold.

1. (One coefficient) Let $n \ge 2$ and $a$, $a_2, \dots, a_n$, $b_2, \dots, b_n \in F^{\times}$. If $\mathsf{q}[a, a_2, \dots, a_n]$ and $\mathsf{q}[a, b_2, \dots, b_n]$ are equivalent, then $\mathsf{q}[a_2, \dots, a_n]$ and $\mathsf{q}[b_2, \dots, b_n]$ are equivalent.
2. (Several coefficients) Let $r, m \ge 1$, let $a_1, \dots, a_r$, $a'_1, \dots, a'_r$, $c_1, \dots, c_m$, $c'_1, \dots, c'_m \in F^{\times}$, and let $\mathsf{q}[a_1, \dots, a_r]$ and $\mathsf{q}[a'_1, \dots, a'_r]$ be equivalent. Then $\mathsf{q}[a_1, \dots, a_r, c_1, \dots, c_m]$ and $\mathsf{q}[a'_1, \dots, a'_r, c'_1, \dots, c'_m]$ are equivalent if and only if $\mathsf{q}[c_1, \dots, c_m]$ and $\mathsf{q}[c'_1, \dots, c'_m]$ are equivalent. In particular this holds when $a_k = a'_k$ for all $k$.
3. (Subspaces) Let $V$, $V'$ be finite-dimensional vector spaces over $F$, let $q$ and $q'$ be nondegenerate quadratic forms on $V$ and $V'$, and let $q$ and $q'$ be equivalent. Let $W$ be a subspace of $V$ and $W'$ a subspace of $V'$ such that $q|_W$ and $q'|_{W'}$ are nondegenerate and equivalent to each other. Then the restriction of $q$ to $\operatorname{Orth}_q(W)$ and the restriction of $q'$ to $\operatorname{Orth}_{q'}(W')$ are equivalent. In particular, if $v \in V$, $v' \in V'$ and $q(v) = q'(v') \ne 0$, this holds for $W = \operatorname{span}_F(v)$ and $W' = \operatorname{span}_F(v')$.
:::

## 직관

수의 등식 $a + b = a + c$에서는 $a$를 지울 수 있습니다. 이차형식의 동치에서도 그럴까요? 변수를 바꾸면 첫 변수와 나머지 변수가 뒤섞이므로, 같은 항 $ax_1^2$과 $az_1^2$이 있다고 해서 바로 지울 수는 없습니다.

여기서 쓰는 생각은 대입입니다. 새 변수 $z_1$은 $x_1, \dots, x_n$의 일차식입니다. $z_1 = x_1$이라는 식을 $x_1$에 관한 일차방정식으로 보고 풀면 $x_1$이 나머지 변수의 일차식으로 나옵니다. 그 식을 대입하면 양변의 첫 항이 같아져 정말로 지워집니다. 방정식을 풀 때 $x_1$의 계수 $1 - m_{1,1}$로 나누어야 하는데, 이것이 $0$이면 $z_1$ 대신 $-z_1$을 씁니다. 제곱하면 부호가 사라지므로 등식은 그대로입니다. 표수가 $2$가 아니라는 가정이 이 단계에서 쓰입니다.

지우고 남은 변수 바꾸기가 가역이라는 것은 행렬식으로 확인합니다. 남은 계수가 모두 $0$이 아니라는 가정이 이 단계에서 쓰입니다.

## 증명

:::idea
동치를 주는 변수 바꾸기 $z = Mx$에서 $z_1 = x_1$이 되도록 $x_1$을 나머지 변수의 일차식으로 정한다. 양변의 첫 항이 지워지고, 남은 변수 바꾸기의 행렬이 가역임을 행렬식으로 보인다. (2)는 (1)을 되풀이하고, (3)은 대각화해서 (2)로 옮긴다.
:::

:::hint
$z_1 = m_{1,1}x_1 + y$이고 $y$가 $x_2, \dots, x_n$의 일차식일 때, $z_1 = x_1$이 되는 $x_1$은 무엇인가? 언제 나눌 수 없는가?
:::

:::hint
대각성분이 모두 $0$이 아닌 대각행렬 $A$, $B$에 대하여 $A = N^TBN$이면 $\det N$이 $0$일 수 있는가?
:::

:::proof
"동치의 ($n$)", "쪼개기의 ($n$)", "대각화의 ($n$)"은 차례로 [[equivalent-quadratic-forms|이차형식의 동치]], [[orthogonality-for-a-quadratic-form|이차형식에 관한 직교와 쪼개기]], [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호이다. $M_{n \times n}(F)$와 $\operatorname{diag}$는 [[matrix-over-a-ring|환 위의 행렬]]의 것, 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다.

**(1)** $g = \mathsf{q}[a, a_2, \dots, a_n]$, $h = \mathsf{q}[a, b_2, \dots, b_n]$이라 하고, 표준기저에 관한 대칭행렬 $\operatorname{diag}(a, a_2, \dots, a_n)$과 $\operatorname{diag}(a, b_2, \dots, b_n)$을 $D_g$, $D_h$라 하자(대각화의 (1)의 (i)). 동치의 (5)의 (i)에 의해 $D_g = M^TD_hM$인 가역행렬 $M \in M_{n \times n}(F)$가 있다.

**$m_{1,1} \ne 1$로 만들기.** $m_{1,1} = 1$이면 $J = \operatorname{diag}(-1, 1, \dots, 1)$에 대하여 $M$을 $JM$으로 바꾼다. $JJ = I_n$이므로 $J$와 $JM$은 가역이고([[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (5)의 (iii)), $J^TD_hJ = D_h$이므로 $(JM)^TD_h(JM) = D_g$이다. $JM$의 $(1, 1)$ 성분은 $-1$이고, 표수가 $2$가 아니므로 $-1 \ne 1$이다. 따라서 처음부터 $m_{1,1} \ne 1$이라 해도 된다.

**대입.** $x \in F^n$이고 $z = Mx$이면 동치의 (4)에 의해 $h(z) = g(x)$이다. $u = (x_2, \dots, x_n) \in F^{n-1}$에 대하여
$$
\begin{aligned}
y &= \sum_{k=2}^{n} m_{1,k}x_k, \\
x_1 &= (1 - m_{1,1})^{-1}y
\end{aligned}
$$
로 두고 $x = (x_1, x_2, \dots, x_n)$, $z = Mx$라 하자. $(1 - m_{1,1})x_1 = y$이므로
$$
z_1 = m_{1,1}x_1 + y = x_1
$$
이다. $h(z) = g(x)$의 양변에서 $az_1^2 = ax_1^2$을 빼면
$$
\sum_{i=2}^{n} b_iz_i^2 = \sum_{i=2}^{n} a_ix_i^2
$$
이다. $2 \le i \le n$이면
$$
\begin{aligned}
z_i &= m_{i,1}x_1 + \sum_{k=2}^{n} m_{i,k}x_k \\
&= \sum_{k=2}^{n} n_{i,k}x_k
\end{aligned}
$$
이다. 여기서 $n_{i,k} = m_{i,k} + m_{i,1}(1 - m_{1,1})^{-1}m_{1,k}$이고, 이것은 $u$에 달려 있지 않다.

**가역.** $(i - 1, k - 1)$ 성분이 $n_{i,k}$($2 \le i, k \le n$)인 행렬을 $N \in M_{(n-1) \times (n-1)}(F)$라 하고 $A = \operatorname{diag}(a_2, \dots, a_n)$, $B = \operatorname{diag}(b_2, \dots, b_n)$이라 하자. 방금 보인 것은 모든 $u \in F^{n-1}$에서 $q_B(Nu) = q_A(u)$라는 것이다. 동치의 (4)에 의해 $q_{N^TBN} = q_A$이고, 두 행렬은 대칭행렬이므로 [[quadratic-form-over-a-field|체 위의 이차형식]]의 (5)의 (i)에 의해 $N^TBN = A$이다. 동치의 (6)에 의해
$$
(\det N)^2 \det B = \det A
$$
이고, $a_2, \dots, a_n$이 모두 $0$이 아니므로 $\det A \ne 0$이다. 따라서 $\det N \ne 0$이고 $N$은 가역이다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)). 동치의 (5)의 (i)에 의해 $q_B$와 $q_A$, 곧 $\mathsf{q}[b_2, \dots, b_n]$과 $\mathsf{q}[a_2, \dots, a_n]$은 동치이다.

**(2)** 뒷부분이 동치이면 대각화의 (4)의 (iv)에 의해 전체가 동치이다. 거꾸로 전체가 동치라 하자. 대각화의 (4)의 (iv)에 의해 $\mathsf{q}[a'_1, \dots, a'_r, c'_1, \dots, c'_m]$은 $\mathsf{q}[a_1, \dots, a_r, c'_1, \dots, c'_m]$과 동치이므로, 동치의 (1)에 의해 $\mathsf{q}[a_1, \dots, a_r, c_1, \dots, c_m]$과 $\mathsf{q}[a_1, \dots, a_r, c'_1, \dots, c'_m]$은 동치이다. $r$에 대한 [[mathematical-induction|귀납]]으로 이때 뒷부분이 동치임을 보인다. $r = 1$이면 (1)이다. $r \ge 2$이면 (1)로 $a_1$을 지운 것에 귀납 가정을 쓴다.

**(3)** $U = \operatorname{Orth}_q(W)$, $U' = \operatorname{Orth}_{q'}(W')$이라 하고 $V$와 $V'$의 차원을 $n$, $W$와 $W'$의 차원을 $r$이라 하자(동치의 (3)의 (i)). 쪼개기의 (2)와 (4)에 의해 $U$와 $U'$의 차원은 $n - r$이고 $q|_U$와 $q'|_{U'}$은 비퇴화이다. $n - r = 0$이면 $U$와 $U'$은 영공간이므로 두 제한은 동치이다. $r = 0$이면 $U = V$, $U' = V'$(쪼개기의 (1))이므로 가정 그대로이다. $r \ge 1$이고 $n - r \ge 1$이라 하자. 대각화의 (2)의 (ii)와 (1)의 (ii)에 의해 계수가 모두 $0$이 아닌 대각형으로 $q|_W$가 $\mathsf{q}[a_1, \dots, a_r]$과, $q|_U$가 $\mathsf{q}[c_1, \dots, c_{n-r}]$과, $q'|_{U'}$이 $\mathsf{q}[c'_1, \dots, c'_{n-r}]$과 동치이게 잡는다. $q'|_{W'}$도 $\mathsf{q}[a_1, \dots, a_r]$과 동치이다. 대각화의 (5)의 (i)에 의해 $q$는 $\mathsf{q}[a_1, \dots, a_r, c_1, \dots, c_{n-r}]$과, $q'$은 $\mathsf{q}[a_1, \dots, a_r, c'_1, \dots, c'_{n-r}]$과 동치이다. (2)에 의해 $\mathsf{q}[c_1, \dots, c_{n-r}]$과 $\mathsf{q}[c'_1, \dots, c'_{n-r}]$이 동치이고, 따라서 $q|_U$와 $q'|_{U'}$이 동치이다.

마지막 문장: 쪼개기의 (5)에 의해 두 제한은 $1$차원이고 비퇴화이며, 대각화의 (2)의 (ii)에 의해 둘 다 $\mathsf{q}[q(v)]$와 동치이다.
:::

## 예시와 반례

:::example[대입으로 항이 지워지는 모습]
$\mathbb{Q}$에서 $z_1 = \frac{3}{5}x_1 + \frac{4}{5}x_2$, $z_2 = -\frac{4}{5}x_1 + \frac{3}{5}x_2$로 두면 $z_1^2 + z_2^2 = x_1^2 + x_2^2$입니다. $m_{1,1} = \frac{3}{5}$이므로 $x_1 = \left(\frac{2}{5}\right)^{-1} \cdot \frac{4}{5}x_2 = 2x_2$를 대입합니다. 그러면 $z_1 = 2x_2 = x_1$이고 $z_2 = -\frac{8}{5}x_2 + \frac{3}{5}x_2 = -x_2$이므로 첫 항이 지워지고 $z_2^2 = x_2^2$이 남습니다. 남은 행렬 $N$은 $(-1)$입니다.
:::

:::example[소거로 동치가 아님을 보이기]
$\mathbb{Q}$에서 $\mathsf{q}[1, 1, 1]$과 $\mathsf{q}[1, 3, 3]$은 행렬식의 비가 $3^2$입니다. 두 이차형식이 동치라면 (1)에 의해 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$이 동치여야 하는데, [[quadratic-form-over-a-field-examples|체 위의 이차형식의 예]]의 (4)의 (iii)에 의해 그렇지 않습니다. 따라서 동치가 아닙니다.
:::

:::counterexample[앞 계수가 동치가 아닌 경우]
$\mathbb{Q}$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[2, 2]$는 $1^2 + 1^2 = 2$이므로 동치입니다([[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (ii)). 그러나 $\mathsf{q}[1]$과 $\mathsf{q}[2]$는 $2$가 유리수의 제곱이 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) 동치가 아닙니다. (2)에서 앞부분이 동치라는 가정을 빼면 뒷부분의 동치를 얻지 못합니다.
:::

## 확인 질문

:::check[(1)의 결론에서 $a_2 = b_2$를 얻을 수 있는가?]
얻을 수 없습니다. $\mathbb{Q}$에서 $\mathsf{q}[1, 5]$와 $\mathsf{q}[1, 20]$은 $20 = 5 \cdot 2^2$이므로 동치이고, 소거하면 $\mathsf{q}[5]$와 $\mathsf{q}[20]$이 동치라는 것을 얻습니다. 계수가 같다는 것은 아닙니다.
:::

:::check[$M = I_n$일 때 증명의 대입은 어떻게 되는가?]
$m_{1,1} = 1$이므로 먼저 $M$을 $J = \operatorname{diag}(-1, 1, \dots, 1)$로 바꿉니다. 그러면 $m_{1,1} = -1$이고 $m_{1,k} = 0$($k \ge 2$)이므로 $y = 0$, $x_1 = 0$입니다. $z_1 = 0$, $z_i = x_i$($i \ge 2$)이고 $N = I_{n-1}$입니다.
:::
