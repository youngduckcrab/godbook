---
title: 두 계수씩 바꾸어 옮겨 가기
title_en: Changing Two Coefficients at a Time
aliases: [두 계수씩 바꾸기, Witt chain equivalence, changing two coefficients at a time]
kind: theorem
field: linear-algebra
msc: ["11E04", "11E81"]
level: undergrad
summary: 계수가 모두 0 이 아니고 길이가 2 이상인 두 대각형이 동치이면, 한 번에 두 계수만 동치인 두 계수로 바꾸는 걸음을 유한 번 되풀이하여 한 열에서 다른 열로 갈 수 있다. 따라서 한 걸음에서 변하지 않는 양은 동치인 대각형에서 같다.
proof: full
requires: [field, characteristic-of-a-ring, function, well-ordering-principle, mathematical-induction, equivalent-quadratic-forms, nondegenerate-quadratic-form, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, witt-cancellation-theorem]
sources:
  - ref: tau-ceti-quadratic-forms
    loc: "exists_diagonalChain_first_eq_of_mem_unitValueSet, diagonalChain_iff_equivalent, diagonalChain_iff_equivalent_of_two_le, WittChain.lean:15–25, 84–138, 165–217"
    checked: original
    note: "diagonalChain_iff_equivalent 가 (3)이고, 출처는 이것을 Witt's chain theorem 이라 부른다. 나타내는 값을 첫 계수로 옮기고 소거한 뒤 길이의 귀납을 쓰는 뼈대는 같다. 첫 계수로 옮기는 단계에서 출처는 첫 항과 나머지의 합으로 나누어 길이의 귀납을 쓰고, 이 항목은 0 이 아닌 좌표의 개수가 가장 작은 쌍을 잡는다. 출처도 길이가 1 이면 두 자리를 고를 수 없어 진술이 성립하지 않는다고 적는다(15–25줄)."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms 절, Orthogonal basis 소절, Definition contiguous, Theorem exists_chain, blueprint/src/quadratic_forms.tex:135–157; Lemma HM_inv_well_defined, 같은 파일 251–270"
    checked: original
    note: "출처는 차원이 3 이상일 때 두 직교 기저를, 이웃한 것끼리 벡터 하나를 함께 갖는 직교 기저의 유한 열로 잇는 정리를 진술하고 증명은 다른 책을 가리킨다. 이웃한 기저가 벡터 하나를 함께 갖는다는 조건은 이 항목의 한 걸음과 다르다(차원이 3 이면 나머지 두 계수가 바뀌는 것이어서 한 걸음과 같은 모양이다). Lemma HM_inv_well_defined 는 그 정리를 써서 두 기저의 곱이 같음을 보이고, 이것이 (4)를 쓰는 방식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F$는 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]이고 $F^{\times}$는 $F$의 $0$이 아닌 원소 전체이다. 동치는 [[equivalent-quadratic-forms|이차형식의 동치]], 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 것이다. $n \ge 2$라 하고, 이 항목에서 "열"은 $F^{\times}$의 원소의 길이 $n$인 열을 뜻한다.

**걸음.** 열 $a = (a_1, \dots, a_n)$에서 열 $a' = (a'_1, \dots, a'_n)$으로 **한 걸음에 간다**는 것은 정확히, $i \ne j$인 $i, j \in \{1, \dots, n\}$이 있어 $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[a'_i, a'_j]$이 동치이고 $i$도 $j$도 아닌 모든 $k$에서 $a'_k = a_k$일 때이다. 열 $a$에서 열 $b$로 **유한 번의 걸음으로 간다**는 것은 정확히, 정수 $t \ge 0$과 열들 $a^{(0)}, \dots, a^{(t)}$이 있어 $a^{(0)} = a$, $a^{(t)} = b$이고 $1 \le l \le t$인 모든 $l$에서 $a^{(l-1)}$에서 $a^{(l)}$로 한 걸음에 갈 때이다.

다음이 성립한다. $a$, $a'$, $b$는 열이다.

1. (걸음이 지키는 것) $a$에서 $a'$으로 한 걸음에 가면 $a'$에서 $a$로도 한 걸음에 가고, 그 $i$, $j$에 대하여 $a'_ia'_j = s^2a_ia_j$인 $s \in F^{\times}$가 있으며, $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[a'_1, \dots, a'_n]$은 동치이다. 따라서 $a$에서 $b$로 유한 번의 걸음으로 가면 $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[b_1, \dots, b_n]$은 동치이다.
2. (한 걸음의 예) $i \ne j$라 하자. 다음과 같이 바꾸는 것은 각각 한 걸음이다. 적지 않은 자리는 그대로 둔다.
   - (i) $i$번째 항과 $j$번째 항을 맞바꾼다.
   - (ii) $s \in F^{\times}$에 대하여 $i$번째 항을 $a_is^2$으로 바꾼다.
   - (iii) $u, v \in F$이고 $e = a_iu^2 + a_jv^2 \ne 0$일 때, $i$번째 항을 $e$로, $j$번째 항을 $ea_ia_j$로 바꾼다.
3. (정리) $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[b_1, \dots, b_n]$이 동치인 것은 정확히 $a$에서 $b$로 유한 번의 걸음으로 갈 때이다.
4. (걸음에서 변하지 않는 양) $X$가 집합이고 $\Phi$가 열 전체의 집합에서 $X$로 가는 [[function|함수]]이며, $a$에서 $a'$으로 한 걸음에 갈 때마다 $\Phi(a) = \Phi(a')$이라 하자. 그러면 $\mathsf{q}[a_1, \dots, a_n]$과 $\mathsf{q}[b_1, \dots, b_n]$이 동치일 때 $\Phi(a) = \Phi(b)$이다.
:::

:::english
Let $F$ be a field whose characteristic is not $2$, and let $F^{\times}$ be the set of nonzero elements of $F$. Let $n \ge 2$. In this entry a "sequence" means a sequence of length $n$ of elements of $F^{\times}$.

**Steps.** We say that one **goes in one step** from the sequence $a = (a_1, \dots, a_n)$ to the sequence $a' = (a'_1, \dots, a'_n)$ if and only if there are $i, j \in \{1, \dots, n\}$ with $i \ne j$ such that $\mathsf{q}[a_i, a_j]$ and $\mathsf{q}[a'_i, a'_j]$ are equivalent and $a'_k = a_k$ for every $k$ other than $i$ and $j$. We say that one **goes in finitely many steps** from $a$ to $b$ if and only if there are an integer $t \ge 0$ and sequences $a^{(0)}, \dots, a^{(t)}$ such that $a^{(0)} = a$, $a^{(t)} = b$, and one goes in one step from $a^{(l-1)}$ to $a^{(l)}$ for every $l$ with $1 \le l \le t$.

The following hold. Here $a$, $a'$, $b$ are sequences.

1. (What a step preserves) If one goes in one step from $a$ to $a'$, then one also goes in one step from $a'$ to $a$, there is $s \in F^{\times}$ with $a'_ia'_j = s^2a_ia_j$ for those $i$, $j$, and $\mathsf{q}[a_1, \dots, a_n]$ and $\mathsf{q}[a'_1, \dots, a'_n]$ are equivalent. Hence, if one goes in finitely many steps from $a$ to $b$, then $\mathsf{q}[a_1, \dots, a_n]$ and $\mathsf{q}[b_1, \dots, b_n]$ are equivalent.
2. (Examples of steps) Let $i \ne j$. Each of the following changes is one step. The positions not mentioned are left as they are.
   - (i) Interchange the $i$th and the $j$th terms.
   - (ii) For $s \in F^{\times}$, replace the $i$th term by $a_is^2$.
   - (iii) If $u, v \in F$ and $e = a_iu^2 + a_jv^2 \ne 0$, replace the $i$th term by $e$ and the $j$th term by $ea_ia_j$.
3. (Theorem) $\mathsf{q}[a_1, \dots, a_n]$ and $\mathsf{q}[b_1, \dots, b_n]$ are equivalent if and only if one goes in finitely many steps from $a$ to $b$.
4. (Quantities unchanged by steps) Let $X$ be a set and let $\Phi$ be a function from the set of all sequences to $X$ such that $\Phi(a) = \Phi(a')$ whenever one goes in one step from $a$ to $a'$. If $\mathsf{q}[a_1, \dots, a_n]$ and $\mathsf{q}[b_1, \dots, b_n]$ are equivalent, then $\Phi(a) = \Phi(b)$.
:::

## 직관

대각형의 계수는 하나로 정해지지 않습니다. 그래서 계수로 만든 어떤 양이 이차형식의 성질인지 확인하려면, 동치인 두 대각형에서 그 양이 같은지 보아야 합니다. 두 대각형을 잇는 변수 바꾸기는 변수 $n$개를 한꺼번에 섞으므로 직접 따라가기 어렵습니다. 이 정리는 그 일을 두 변수의 문제로 줄여 줍니다. 두 계수만 바뀔 때 같다는 것을 확인하면 충분하고, 그것이 (4)입니다.

증명은 $a$의 첫 계수를 $b_1$로 바꾸는 일이 중심입니다. $b_1$은 첫 이차형식의 값이므로 $b_1 = a_1x_1^2 + \cdots + a_nx_n^2$으로 적힙니다. 오른쪽의 항 두 개를 묶어 새 계수 하나로 만들면 항이 하나 줄어듭니다. 되풀이하면 항 하나만 남고, 그때 $b_1$은 계수 하나에 제곱을 곱한 것입니다. 묶으려는 두 항의 합이 $0$이면 새 계수로 쓸 수 없다는 것이 걸림돌인데, 항이 셋 이상이면 합이 $0$이 아닌 두 항을 고를 수 있습니다. 표수가 $2$가 아니라는 가정이 여기서 다시 쓰입니다.

첫 계수가 맞으면 비트의 소거 정리로 지우고, 하나 짧은 열로 넘어갑니다. 길이가 $1$인 열에서는 두 자리를 고를 수 없으므로 $n \ge 2$로 시작합니다.

## 증명

:::idea
$a$에서 갈 수 있는 열 $c$와 $\mathsf{q}[c_1, \dots, c_n](x) = b_1$인 $x$의 쌍 가운데 $0$이 아닌 좌표의 개수가 가장 작은 것을 잡는다. 개수가 $2$ 이상이면 두 항을 묶어 더 줄일 수 있으므로 개수는 $1$이다. 그러면 첫 항을 $b_1$로 만들 수 있고, 비트의 소거 정리와 $n$에 대한 귀납을 쓴다.
:::

:::hint
$c_ix_i^2$, $c_jx_j^2$, $c_kx_k^2$이 모두 $0$이 아닐 때, 둘씩 더한 세 합이 모두 $0$일 수 있는가?
:::

:::hint
$e = c_ix_i^2 + c_jx_j^2 \ne 0$이면 $(c_i, c_j)$를 $(e, ec_ic_j)$로 바꾼 뒤 값 $b_1$을 주는 새 벡터는 무엇인가?
:::

:::proof
"대각화의 ($n$)"은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 번호이다. 열 $c = (c_1, \dots, c_n)$에 대하여 $\mathsf{q}[c_1, \dots, c_n]$을 $\mathsf{q}[c]$로 줄여 쓴다.

**(1)** 동치는 대칭이므로([[equivalent-quadratic-forms|이차형식의 동치]]의 (1)) 거꾸로도 한 걸음이다. $s$는 $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[a'_i, a'_j]$에 [[nondegenerate-quadratic-form|비퇴화 이차형식]]의 (3)의 (i)과 대각화의 (1)의 (i)을 써서 얻는다. 전체의 동치는 대각화의 (4)의 (v)이다. 마지막 문장은 걸음의 수 $t$에 대한 [[mathematical-induction|귀납]]과 동치의 반사, 추이이다.

**(2)** (i) $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[a_j, a_i]$는 대각화의 (4)의 (i)에 의해 동치이다. (ii) $\mathsf{q}[a_i, a_j]$와 $\mathsf{q}[a_is^2, a_j]$는 대각화의 (4)의 (ii)에 의해 동치이다. (iii) $\mathsf{q}[a_i, a_j]$는 행렬식이 $a_ia_j \ne 0$이므로 비퇴화이고 $(u, v)$에서 값이 $e \ne 0$이다. [[represented-values-and-isotropy|나타내는 값의 판정]]의 (1)의 (ii)에 의해 $\mathsf{q}[e, ea_ia_j]$와 동치이다. 바뀐 항은 모두 $F^{\times}$에 속한다.

**(3)** 유한 번의 걸음으로 가면 동치라는 것은 (1)이다. 거꾸로를 $n$에 대한 귀납으로 보인다. $n = 2$이면 $i = 1$, $j = 2$로 한 걸음이다. $n \ge 3$이고 길이 $n - 1$인 열에서 성립한다고 하자. $\mathsf{q}[a]$와 $\mathsf{q}[b]$가 동치라 하자.

**쌍을 잡기.** 다음을 만족하는 열 $c$와 $x \in F^n$의 쌍 $(c, x)$를 생각한다.

- $a$에서 $c$로 유한 번의 걸음으로 간다.
- $\mathsf{q}[c](x) = b_1$이다.

그런 쌍이 있다. $\mathsf{q}[b]$는 $e_1$에서 값이 $b_1$이므로 $b_1$을 나타내고, 동치인 $\mathsf{q}[a]$도 $b_1$을 나타내므로([[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (1)의 (ii)) $c = a$로 둔 쌍이 있다. 쌍 $(c, x)$마다 $x_k \ne 0$인 $k$의 개수를 $\nu$라 하자. $b_1 \ne 0$이므로 $x \ne 0$이고 $\nu$는 자연수이다. [[well-ordering-principle|정렬 원리]]의 (2)에 의해 $\nu$가 가장 작은 쌍 $(c, x)$를 잡는다. $\nu = 1$임을 보인다.

**합이 $0$이 아닌 두 자리.** $\nu \ge 2$라 하자. $x_i \ne 0$, $x_j \ne 0$, $i \ne j$이고 $c_ix_i^2 + c_jx_j^2 \ne 0$인 $i$, $j$가 있음을 보인다. $\nu = 2$이면 $x_k \ne 0$인 두 자리를 $i$, $j$로 잡는다. $c_ix_i^2 + c_jx_j^2 = \mathsf{q}[c](x) = b_1 \ne 0$이다. $\nu \ge 3$이면 $x_k \ne 0$인 서로 다른 세 자리를 잡고 그 자리의 항 $c_kx_k^2$을 $A$, $B$, $C$라 하자. 셋은 모두 $0$이 아니다. $A + B$, $B + C$, $A + C$가 모두 $0$이면 $A = -B = C$이고 $A + C = 2A = 0$이다. 표수가 $2$가 아니므로 $A = 0$이 되어 어긋난다. 따라서 세 합 가운데 $0$이 아닌 것이 있다.

**개수 줄이기.** 그 $i$, $j$에 대하여 $e = c_ix_i^2 + c_jx_j^2$이라 하고, $c$의 $i$번째 항을 $e$로, $j$번째 항을 $ec_ic_j$로 바꾼 열을 $c'$이라 하자. (2)의 (iii)에 의해 $c$에서 $c'$으로 한 걸음에 가므로 $a$에서 $c'$으로 유한 번의 걸음으로 간다. $x'$을 $x'_i = 1$, $x'_j = 0$이고 그 밖의 $k$에서 $x'_k = x_k$인 $F^n$의 원소라 하면
$$
\begin{aligned}
\mathsf{q}[c'](x') &= e + \sum_{k \ne i, j} c_kx_k^2 \\
&= \mathsf{q}[c](x) = b_1
\end{aligned}
$$
이다($\sum_{k \ne i, j}$는 $i$도 $j$도 아닌 $k$에 관한 합이다). 쌍 $(c', x')$에서 $0$이 아닌 좌표의 개수는 $\nu - 1$이므로 $\nu$를 고른 것과 어긋난다. 따라서 $\nu = 1$이다.

**첫 항 맞추기.** $x_i \ne 0$인 자리 $i$가 하나뿐이므로 $b_1 = c_ix_i^2$이다. (2)의 (ii)에 의해 한 걸음으로 $c$의 $i$번째 항을 $c_ix_i^2 = b_1$로 바꾼다. $i \ne 1$이면 (2)의 (i)에 의해 한 걸음으로 첫째 항과 $i$번째 항을 맞바꾼다. 이렇게 얻은 열을 $d$라 하면 $a$에서 $d$로 유한 번의 걸음으로 가고 $d_1 = b_1$이다.

**소거와 귀납.** (1)에 의해 $\mathsf{q}[d]$는 $\mathsf{q}[a]$와 동치이고, 따라서 $\mathsf{q}[b]$와 동치이다. $d_1 = b_1$이고 $n \ge 3$이므로 [[witt-cancellation-theorem|비트의 소거 정리]]의 (1)에 의해 $\mathsf{q}[d_2, \dots, d_n]$과 $\mathsf{q}[b_2, \dots, b_n]$은 동치이다. 두 열의 길이는 $n - 1 \ge 2$이므로 귀납 가정에 의해 $(d_2, \dots, d_n)$에서 $(b_2, \dots, b_n)$으로 유한 번의 걸음으로 간다. 이 걸음들에 나오는 길이 $n - 1$인 열마다 맨 앞에 $b_1$을 붙인다. 이웃한 두 열은 바뀌는 두 자리에서 같은 동치를 만족하고 첫째 자리를 포함한 나머지 자리에서 같으므로, 붙인 열들도 한 걸음씩 이어진다. 따라서 $d$에서 $b$로 유한 번의 걸음으로 간다. $a$에서 $d$로 가는 걸음들 뒤에 이어 붙인다.

**(4)** (3)에 의해 $a$에서 $b$로 유한 번의 걸음으로 간다. 걸음의 수에 대한 귀납으로 $\Phi(a) = \Phi(b)$이다.
:::

## 예시와 반례

:::example[유리수에서 첫 계수를 3 으로 만들기]
$\mathbb{Q}$에서 $a = (1, 1, 1)$이고 $3 = 1^2 + 1^2 + 1^2$입니다. 첫째와 둘째 항을 묶으면 $e = 2$이고 $(2, 2, 1)$이 됩니다. 이 열에서 $3 = 2 \cdot 1^2 + 1 \cdot 1^2$이므로 첫째와 셋째 항을 묶으면 $e = 3$이고 셋째 항은 $3 \cdot 2 \cdot 1 = 6$이 됩니다. 두 걸음으로 $(3, 2, 6)$에 왔고, $\mathsf{q}[1, 1, 1]$과 $\mathsf{q}[3, 2, 6]$은 동치입니다. 행렬식은 $1$과 $36 = 6^2$입니다.
:::

:::example[합이 0 인 두 자리를 피하기]
$\mathbb{Q}$에서 $c = (1, -1, 3)$, $x = (1, 1, 1)$이면 값은 $3$입니다. 첫째와 둘째 자리의 합은 $1 - 1 = 0$이므로 묶을 수 없습니다. 첫째와 셋째 자리는 합이 $4$이므로 $(4, -1, 12)$로 바꿀 수 있고, 새 벡터 $(1, 1, 0)$에서 값은 $4 - 1 = 3$입니다. $0$이 아닌 좌표가 셋에서 둘로 줄었습니다.
:::

:::counterexample[길이가 1 인 열]
$\mathbb{Q}$에서 $\mathsf{q}[1]$과 $\mathsf{q}[4]$는 동치이지만 길이가 $1$인 열에서는 서로 다른 두 자리를 고를 수 없으므로 걸음이 없습니다. (3)에서 $n \ge 2$를 뺄 수 없습니다.
:::

:::counterexample[동치가 아닌 두 계수로 바꾸기]
$\mathbb{Q}$에서 $(1, 1, 1)$의 첫 두 항을 $(1, 2)$로 바꾸는 것은 걸음이 아닙니다. $\mathsf{q}[1, 1]$과 $\mathsf{q}[1, 2]$는 행렬식의 비 $2$가 제곱이 아니어서 동치가 아닙니다. (1)에 의해 걸음에서는 바뀌는 두 항의 곱에 제곱이 곱해집니다.
:::

## 확인 질문

:::check[(4)에서 $\Phi(a)$를 계수의 곱 $a_1a_2 \cdots a_n$으로 잡을 수 있는가?]
$\mathbb{Q}$에서는 잡을 수 없습니다. 한 걸음에서 곱에는 제곱이 곱해질 수 있습니다. 예컨대 $(1, 1)$에서 $(4, 1)$로 한 걸음에 가지만 곱은 $1$과 $4$입니다. $\mathbb{Q}$에서 곱의 부호로 잡으면 $s^2 > 0$이므로 (1)에 의해 조건을 만족합니다.
:::

:::check[$n = 2$일 때 $a$에서 $b$로 가는 데 몇 걸음이 필요한가?]
$\mathsf{q}[a_1, a_2]$와 $\mathsf{q}[b_1, b_2]$가 동치이면 걸음의 정의에서 바로 한 걸음입니다. 같은 열이면 $0$걸음으로도 됩니다.
:::
