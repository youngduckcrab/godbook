---
title: 켤레와 안정화는 동치를 준다
title_en: Conjugation and Stabilization Give Equivalent Closures
aliases: [마르코프 움직임, 땋임의 안정화, 땋임의 켤레와 닫힘, Markov moves, stabilization of a braid, conjugation of braids, destabilization]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "20F36"]
level: undergrad
summary: 같은 땋임을 나타내는 두 낱말의 닫힘은 동치이고, 켤레인 두 땋임의 닫힘도 동치이며, 가닥을 하나 늘리고 새 생성원이나 그 역원을 하나 곱해도 닫힘은 동치이다. 그래서 다이어그램의 불변량마다 땋임군 위의 함수가 하나씩 생기고, 그 함수는 켤레와 안정화에서 값이 바뀌지 않는다.
requires: [set, function, injective-surjective-bijective, equivalence-relation, equivalence-class, mathematical-induction, prime-number, well-ordering-principle, group, symmetric-group, cycle-permutation, conjugacy-class, transposition-changes-orbit-count, first-return-permutation, braid-group, link-diagram, deleting-passes, reidemeister-moves, equivalence-of-link-diagrams, invariant-of-diagrams, jones-polynomial-examples, closure-of-a-braid-word]
proof: full
sources:
  - ref: abad-braid-group-representations
    loc: "3.3절 Braids, knots and the Alexander Conway polynomial, 움직임 M1, M2, p. 11, Definition 3.8, Theorem 3.9, Definition 3.10, p. 12"
    checked: original
    note: "출처는 켤레를 M1, σ_n^{±1} 을 왼쪽에 곱하는 것을 M2 라 하고, 두 움직임이 만드는 가장 작은 동치관계를 마르코프 동치라 한다. Theorem 3.9(마르코프 정리)는 두 땋임이 마르코프 동치인 것과 두 닫힘이 같은 방향 있는 연환을 나타내는 것이 서로 필요충분조건이라는 것이고, 증명은 다른 책에 맡긴다. 이 항목은 낱말의 닫힘이라는 자료에 대하여 앞의 것에서 뒤의 것으로 가는 방향만 증명한다. σ_n^{±1} 을 오른쪽에 곱하지만 켤레이므로 차이가 없다. Definition 3.10 의 마르코프 함수는 (5)의 두 등식을 만족하는 함수들의 열이다. 출처는 마르코프 함수가 연환의 불변량을 준다는 것을 Theorem 3.9 에서 얻고(p.12), (5)는 거꾸로 불변량에서 이런 함수들의 열을 얻는다."
  - ref: birman-brendle-braids-survey
    loc: "2장 From knots to braids 의 첫머리, p. 12; 2.3절 Markov's Theorem, Figure 7, Theorem 4, pp. 18–19, 그 증명, pp. 19–26; 4.3절, p. 49"
    checked: original
    note: "출처는 가닥을 하나 늘리는 것을 'stabilization', 줄이는 것을 'destabilization'이라 한다. Theorem 4 는 같은 방향 있는 연환을 나타내는 두 닫힌 땋임이 땋임 동위와 안정화와 그 역으로 이어진다는 것이고, 출처는 라이데마이스터 정리에서 출발하는 증명을 싣는다. 이 항목은 그 정리를 쓰지 않고 진술하지도 않는다. 2장의 첫머리는 켤레인 땋임이 동치인 매듭을 준다고 적는다. 이것은 (3)에 해당한다. p.49 는 안정화를 (4)와 같이 σ_n^{±1} 을 오른쪽에 곱하는 것으로 적고, 헤케 대수 위의, 켤레류에서 일정한 trace 함수를 안정화에서도 바뀌지 않게 고쳐 연환의 불변량을 만든다."
  - ref: polyak-reidemeister-moves
    loc: "1절, p. 4 와 각주 2, Figure 7, p. 5"
    checked: original
    note: "출처는 세 교차점이 모두 양인 R3 을 Ω3b 라 하고, 마르코프 정리에 의해 Ω1a, Ω1c, Ω2a, Ω2b, Ω3b 만으로 닫힘이 같은 연환인 두 땋임 사이를 오갈 수 있다고 적는다. (1)의 (iii)에서 쓰는 R3 도 세 교차점이 모두 양인 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
땋임군 $\mathfrak{B}_n$, $\sigma_i$, $\operatorname{perm}$은 [[braid-group|땋임군]], 땋임 낱말 $\mathbf{b}$, $\beta(\mathbf{b})$, 닫힘 $\operatorname{clos}(\mathbf{b})$는 [[closure-of-a-braid-word|땋임 낱말의 닫힘]]의 것이다. R1, R2, R3과 그 꼴은 [[reidemeister-moves|라이데마이스터 움직임]], 동치 $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], 동형은 [[link-diagram|연환 다이어그램]]의 것이다. $n$은 자연수이고 $s, t \in \{1, -1\}$이다.

1. (낱말을 고치기) $\mathbf{u}$, $\mathbf{v}$가 $n$가닥 땋임 낱말이라 하자.
   - (i) $1 \le i \le n - 1$이면 $\operatorname{clos}(\mathbf{u}\,\sigma_i^{s}\sigma_i^{-s}\,\mathbf{v})$에 R2를 한 번 해서 $\operatorname{clos}(\mathbf{u}\mathbf{v})$와 동형인 다이어그램을 얻는다.
   - (ii) $|i - j| \ge 2$이면 $\operatorname{clos}(\mathbf{u}\,\sigma_i^{s}\sigma_j^{t}\,\mathbf{v})$와 $\operatorname{clos}(\mathbf{u}\,\sigma_j^{t}\sigma_i^{s}\,\mathbf{v})$는 동형이다.
   - (iii) $1 \le i \le n - 2$이면 $\operatorname{clos}(\mathbf{u}\,\sigma_i\sigma_{i+1}\sigma_i\,\mathbf{v})$에 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3을 한 번 해서 $\operatorname{clos}(\mathbf{u}\,\sigma_{i+1}\sigma_i\sigma_{i+1}\,\mathbf{v})$와 동형인 다이어그램을 얻는다.
2. (같은 땋임) $\mathbf{a}$, $\mathbf{b}$가 $n$가닥 땋임 낱말이고 $\beta(\mathbf{a}) = \beta(\mathbf{b})$이면 $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{b})$이다.
3. (켤레) $\mathbf{a}$, $\mathbf{b}$가 $n$가닥 땋임 낱말이고 $\beta(\mathbf{a})$와 $\beta(\mathbf{b})$가 $\mathfrak{B}_n$에서 [[conjugacy-class|켤레]]이면 $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{b})$이다.
4. (안정화) $\mathbf{b}$가 $n$가닥 땋임 낱말이면, $n + 1$가닥 땋임 낱말 $\mathbf{b}\,\sigma_n^{s}$의 닫힘에 R1을 한 번 해서 $\operatorname{clos}(\mathbf{b})$를 얻는다. 따라서 $\operatorname{clos}(\mathbf{b}\,\sigma_n^{s}) \sim \operatorname{clos}(\mathbf{b})$이다. $\mathbf{b}$에서 $\mathbf{b}\,\sigma_n^{s}$로 가는 것을 **안정화**(stabilization)라 한다.
5. (불변량이 주는 함수) $J$가 다이어그램의 [[invariant-of-diagrams|불변량]]이라 하자. $\beta \in \mathfrak{B}_n$에 대하여 $\beta(\mathbf{b}) = \beta$인 낱말 $\mathbf{b}$를 하나 골라 $J_n(\beta) = J(\operatorname{clos}(\mathbf{b}))$로 두면 이 값은 $\mathbf{b}$의 선택에 상관없다. 모든 $\beta, \gamma \in \mathfrak{B}_n$에서
   $$
   \begin{gathered}
   J_n(\gamma\beta\gamma^{-1}) = J_n(\beta), \\
   J_{n+1}(\beta'\sigma_n^{s}) = J_n(\beta)
   \end{gathered}
   $$
   이다. 여기서 $\beta' \in \mathfrak{B}_{n+1}$은 땋임군의 (7)의 준동형에 의한 $\beta$의 상이다.
:::

:::english
The braid group $\mathfrak{B}_n$, the $\sigma_i$ and $\operatorname{perm}$ are those of the braid group; braid words $\mathbf{b}$, $\beta(\mathbf{b})$ and the closure $\operatorname{clos}(\mathbf{b})$ are those of the closure of a braid word. R1, R2, R3 and their forms are the Reidemeister moves, $\sim$ is equivalence of diagrams, and isomorphism is that of link diagrams. $n$ is a natural number and $s, t \in \{1, -1\}$.

1. (Changing a word) Let $\mathbf{u}$ and $\mathbf{v}$ be braid words on $n$ strands.
   - (i) If $1 \le i \le n - 1$, then one R2 on $\operatorname{clos}(\mathbf{u}\,\sigma_i^{s}\sigma_i^{-s}\,\mathbf{v})$ gives a diagram isomorphic to $\operatorname{clos}(\mathbf{u}\mathbf{v})$.
   - (ii) If $|i - j| \ge 2$, then $\operatorname{clos}(\mathbf{u}\,\sigma_i^{s}\sigma_j^{t}\,\mathbf{v})$ and $\operatorname{clos}(\mathbf{u}\,\sigma_j^{t}\sigma_i^{s}\,\mathbf{v})$ are isomorphic.
   - (iii) If $1 \le i \le n - 2$, then one R3 of form $(1, 1, 1; 1, 1, 1)$ on $\operatorname{clos}(\mathbf{u}\,\sigma_i\sigma_{i+1}\sigma_i\,\mathbf{v})$ gives a diagram isomorphic to $\operatorname{clos}(\mathbf{u}\,\sigma_{i+1}\sigma_i\sigma_{i+1}\,\mathbf{v})$.
2. (The same braid) If $\mathbf{a}$ and $\mathbf{b}$ are braid words on $n$ strands with $\beta(\mathbf{a}) = \beta(\mathbf{b})$, then $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{b})$.
3. (Conjugation) If $\mathbf{a}$ and $\mathbf{b}$ are braid words on $n$ strands and $\beta(\mathbf{a})$ and $\beta(\mathbf{b})$ are conjugate in $\mathfrak{B}_n$, then $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{b})$.
4. (Stabilization) If $\mathbf{b}$ is a braid word on $n$ strands, then one R1 on the closure of the braid word $\mathbf{b}\,\sigma_n^{s}$ on $n + 1$ strands gives $\operatorname{clos}(\mathbf{b})$. Hence $\operatorname{clos}(\mathbf{b}\,\sigma_n^{s}) \sim \operatorname{clos}(\mathbf{b})$. Passing from $\mathbf{b}$ to $\mathbf{b}\,\sigma_n^{s}$ is called **stabilization**.
5. (Functions given by an invariant) Let $J$ be an invariant of diagrams. For $\beta \in \mathfrak{B}_n$ choose a word $\mathbf{b}$ with $\beta(\mathbf{b}) = \beta$ and put $J_n(\beta) = J(\operatorname{clos}(\mathbf{b}))$; this value does not depend on the choice of $\mathbf{b}$. For all $\beta, \gamma \in \mathfrak{B}_n$,
   $$
   \begin{gathered}
   J_n(\gamma\beta\gamma^{-1}) = J_n(\beta), \\
   J_{n+1}(\beta'\sigma_n^{s}) = J_n(\beta),
   \end{gathered}
   $$
   where $\beta' \in \mathfrak{B}_{n+1}$ is the image of $\beta$ under the homomorphism in (7) of the braid group.
:::

## 직관

땋임의 관계와 라이데마이스터 움직임은 처음부터 닮아 있습니다. 엇갈림을 했다가 바로 되돌리는 $\sigma_i\sigma_i^{-1}$은 겹쳤던 두 가닥을 떼는 R2이고, 땋임 관계 $\sigma_i\sigma_{i+1}\sigma_i = \sigma_{i+1}\sigma_i\sigma_{i+1}$은 두 가닥의 교차점 위로 셋째 가닥을 미는 R3입니다. 멀리 떨어진 두 엇갈림의 차례를 바꾸는 것은 다이어그램에서는 교차점의 이름을 바꾸는 일일 뿐입니다. 그래서 낱말은 달라도 땋임이 같으면 닫힘은 동치입니다.

켤레는 닫힘이 고리라는 데서 나옵니다. $\gamma\beta\gamma^{-1}$의 위 끝에 있는 $\gamma$를 바깥으로 한 바퀴 돌려 아래 끝에 붙이면 $\gamma^{-1}\gamma$가 되어 사라집니다.

안정화는 R1입니다. 맨 오른쪽에 가닥을 하나 더 늘어뜨리고 $n$번째 가닥과 한 번만 엇갈리게 한 다음 닫으면, 새 가닥은 그 교차점에서 나와 한 바퀴 돌아 같은 교차점으로 돌아오는 고리가 됩니다. 고리를 풀면 원래 닫힘이 남습니다. 새 자리 $n + 1$을 쓰는 교차점이 하나뿐이어야 한다는 점이 중요합니다.

거꾸로 닫힘이 동치인 두 땋임이 언제나 켤레와 안정화로 이어지는지는 훨씬 어려운 물음입니다. 이 항목의 정리는 한 방향만 말합니다. 그 한 방향이면 (5)를 쓰기에 충분합니다.

## 증명

:::idea
닫힘의 다음 통과는 자리마다 그 자리를 쓰는 교차점들의 차례로 정해진다. 그래서 (1)은 고친 글자들의 둘레에서 가닥이 어느 자리로 들어와 어느 자리로 나가는지만 견주면 된다. (2)는 세 가지 고치기로 오갈 수 있는 낱말끼리 묶으면 군이 되고, 땋임군의 보편 성질이 그 군으로 가는 준동형을 준다는 데서 나온다.
:::

:::hint
$\sigma_i\sigma_{i+1}\sigma_i$에 자리 $i$로 들어온 가닥은 어느 통과를 차례로 지나 어느 자리로 나갈까요? $\sigma_{i+1}\sigma_i\sigma_{i+1}$에서는 어떻습니까?
:::

:::hint
낱말의 묶음들이 이루는 군에서 $\sigma_1, \dots, \sigma_{n-1}$의 묶음은 땋임군의 두 관계를 만족합니다. 그러면 땋임이 같은 두 낱말은 같은 묶음에 듭니다.
:::

:::proof
땋임 낱말의 닫힘 항목을 "닫힘 항목"이라 줄여 쓰고, $N_{\mathbf{b}}$, $X$, $A$, $\eta$는 그 항목의 것이다.

**(1)의 (i)** $\mathbf{a} = \mathbf{u}\,\sigma_i^{s}\sigma_i^{-s}\,\mathbf{v}$, $D = \operatorname{clos}(\mathbf{a})$라 하고 $\sigma_i^s$, $\sigma_i^{-s}$의 교차점을 $a$, $b = a + 1$이라 하자. $s = 1$이면 $a_o$는 자리 $i + 1$로 나가고, $b$는 음의 교차점이므로 자리 $i + 1$로 들어오는 것은 $b_o$이다. $a_u$는 자리 $i$로 나가고 그 자리로 들어오는 것은 $b_u$이다. $s = -1$이면 $a_o$는 자리 $i$로 나가고 $b_o$가 거기로 들어오며, $a_u$는 자리 $i + 1$로 나가고 $b_u$가 거기로 들어온다. 닫힘 항목의 (1)에 의해 두 경우 모두 $\nu(a_o) = b_o$, $\nu(a_u) = b_u$이다. $\varepsilon_a = -\varepsilon_b$이므로 R2로 $D - \{a, b\}$를 얻는다.

$D - \{a, b\}$의 성분의 수는 $D$의 것과 같다([[deleting-passes|교차점 지우기와 덩어리 낱말]]의 (1)). 닫힘 항목의 (2)에 의해 그것은 $\beta(\mathbf{a}) = \beta(\mathbf{u}\mathbf{v})$의 치환의 궤도의 개수이고, 따라서 $\operatorname{clos}(\mathbf{u}\mathbf{v})$의 성분의 수와 같다. $\mathbf{u}\mathbf{v}$가 빈 낱말이면 둘 다 교차점이 없고 성분의 수가 같으므로 연환 다이어그램의 (4)에 의해 같은 다이어그램이다.

$\mathbf{u}\mathbf{v}$가 빈 낱말이 아니라 하자. $C_0$을 $a$, $b$가 아닌 교차점의 집합, $h$를 $C_0$에서 $\mathbf{u}\mathbf{v}$의 교차점의 집합으로 가는, 차례를 지키는 전단사라 하자. $h$는 글자를 지킨다. $Z = \{(c, j) \in X : c \in C_0\}$, $\mu(c, j) = (h(c), j)$라 하자. $N_{\mathbf{a}}$로 $Z$의 원소에서 출발해 $a$의 층에 들어가면 $(a, j)$, $(b, s_a(j))$, $(b^+, s_b(s_a(j))) = (b^+, j)$를 차례로 지나 $Z$로 돌아온다. 따라서 $\mu \circ (N_{\mathbf{a}})_{\downarrow Z} = N_{\mathbf{u}\mathbf{v}} \circ \mu$이다. $A_0 = A \cap Z$라 하면 [[first-return-permutation|처음 돌아오는 치환]]의 (5)에 의해
$$
\begin{aligned}
\bigl((N_{\mathbf{a}})_{\downarrow A}\bigr)_{\downarrow A_0} &= (N_{\mathbf{a}})_{\downarrow A_0} \\
&= \bigl((N_{\mathbf{a}})_{\downarrow Z}\bigr)_{\downarrow A_0}
\end{aligned}
$$
이다. 왼쪽을 $\eta$로 옮긴 것이 $D - \{a, b\}$의 다음 통과이고, 오른쪽을 $\mu$로 옮긴 것은 $N_{\mathbf{u}\mathbf{v}}$의 $\mu(A_0)$으로의 처음 돌아오는 치환, 곧 $\operatorname{clos}(\mathbf{u}\mathbf{v})$의 다음 통과를 정하는 것이다. 그러므로 $\hat h$는 두 다음 통과를 서로 옮긴다. 특히 두 다음 통과의 궤도의 개수가 같고, 성분의 수가 같으므로 교차점 없는 원의 개수도 같다. 따라서 $h$는 동형이다.

**(1)의 (ii)** 두 글자의 교차점을 $a$, $b = a + 1$이라 하고 $h$를 $a$와 $b$를 맞바꾸는 함수라 하자. $h$는 글자를 지킨다. $|i - j| \ge 2$이므로 $a$와 $b$가 함께 쓰는 자리는 없다. 따라서 자리마다 그것을 쓰는 교차점을 차례대로 늘어놓은 열은 $h$에 의해 다른 낱말의 같은 열로 옮겨진다. 닫힘 항목의 (1)에 의해 다음 통과는 이 열들과 글자로 정해지므로 $\hat h$는 두 다음 통과를 서로 옮긴다. 쓰이는 자리도 같으므로 $h$는 동형이다.

**(1)의 (iii)** $\mathbf{a} = \mathbf{u}\,\sigma_i\sigma_{i+1}\sigma_i\,\mathbf{v}$의 세 글자의 교차점을 차례로 $1$, $2$, $3$이라 부르고, $\mathbf{a}' = \mathbf{u}\,\sigma_{i+1}\sigma_i\sigma_{i+1}\,\mathbf{v}$의 세 글자의 교차점은 차례로 $3$, $2$, $1$이라 부른다. 다른 교차점은 같은 이름으로 부른다. 모두 양의 교차점이다. 세 글자를 지나는 가닥은 자리의 표에 의해 다음과 같다.

| 들어오는 자리 | $\mathbf{a}$에서 지나는 통과 | $\mathbf{a}'$에서 지나는 통과 | 나가는 자리 |
|---|---|---|---|
| $i$ | $1_o\, 2_o$ | $2_o\, 1_o$ | $i + 2$ |
| $i + 1$ | $1_u\, 3_o$ | $3_o\, 1_u$ | $i + 1$ |
| $i + 2$ | $2_u\, 3_u$ | $3_u\, 2_u$ | $i$ |

$D = \operatorname{clos}(\mathbf{a})$에서 $\nu(1_o) = 2_o$, $\nu(1_u) = 3_o$, $\nu(2_u) = 3_u$이고 부호가 모두 $1$이므로 꼴이 $(1, 1, 1; 1, 1, 1)$인 R3을 할 수 있다. 결과는 $f = (1_o\ 2_o)(1_u\ 3_o)(2_u\ 3_u)$에 대하여 다음 통과를 $f\nu f$로 바꾼 것이다.

$D$에서 표의 세 낱말과, 다른 교차점의 통과 하나씩을 덩어리로 하는 덩어리 표시를 생각하자. 한 덩어리가 자리 $j$로 나가면 그 다음 덩어리는, 세 글자를 한 묶음으로 보고 $j$를 쓰는 다음 교차점이나 묶음을 찾아 거기로 $j$에서 들어오는 덩어리이다. $\operatorname{clos}(\mathbf{a}')$에서도 표의 셋째 열의 세 낱말로 같은 일을 한다. 세 줄마다 들어오는 자리와 나가는 자리가 같고 세 글자 밖은 두 낱말이 같으므로, 덩어리의 다음 덩어리를 정하는 치환이 두 다이어그램에서 같다. 교차점 지우기와 덩어리 낱말의 (4)의 (iv)에 의해 $f\nu f$의 덩어리 표시는 $D$의 덩어리를 $f$로 옮긴 것이고, 그것이 셋째 열의 낱말이다. 같은 (4)의 (ii)에 의해 덩어리 표시는 다음 통과를 하나로 정하므로 $f\nu f$는 $\operatorname{clos}(\mathbf{a}')$의 다음 통과이다. 쓰이는 자리는 두 낱말에서 같으므로 교차점 없는 원의 개수도 같다. 이름을 되돌리면 R3의 결과와 $\operatorname{clos}(\mathbf{a}')$은 동형이다.

**(2)** $n$가닥 땋임 낱말 전체의 집합 위에서, (1)의 세 꼴의 고치기와 그것을 거꾸로 한 것을 유한 번 이어서 $\mathbf{a}$에서 $\mathbf{b}$로 갈 수 있을 때 $\mathbf{a} \approx \mathbf{b}$라 하자. 여기서 (ii)는 $s = t = 1$인 것만 허락해도 된다. $\approx$는 [[equivalence-relation|동치관계]]이다. (1)의 $\mathbf{u}$, $\mathbf{v}$는 아무 낱말이어도 되므로, $\mathbf{a} \approx \mathbf{a}'$이고 $\mathbf{b} \approx \mathbf{b}'$이면 $\mathbf{a}\mathbf{b} \approx \mathbf{a}'\mathbf{b}'$이다. 따라서 [[equivalence-class|동치류]] $[\mathbf{a}]$의 집합 $M$에 $[\mathbf{a}][\mathbf{b}] = [\mathbf{a}\mathbf{b}]$로 연산이 정해지고, 이 연산은 결합법칙을 만족하며 빈 낱말의 류가 항등원이다. (1)의 (i)의 고치기에 의해 $[\sigma_i^{s}][\sigma_i^{-s}]$은 항등원이므로 $[\sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}]$의 역원은 $[\sigma_{i_r}^{-\varepsilon_r} \cdots \sigma_{i_1}^{-\varepsilon_1}]$이다. 곧 $M$은 군이다.

(ii)와 (iii)의 고치기에 의해 $[\sigma_1], \dots, [\sigma_{n-1}]$은 땋임군의 두 관계를 만족한다. 땋임군의 (1)에 의해 모든 $i$에서 $f(\sigma_i) = [\sigma_i]$인 준동형 $f : \mathfrak{B}_n \to M$이 있다. $f(\sigma_i^{-1}) = [\sigma_i]^{-1} = [\sigma_i^{-1}]$이므로 모든 낱말 $\mathbf{b}$에서 $f(\beta(\mathbf{b})) = [\mathbf{b}]$이다. $\beta(\mathbf{a}) = \beta(\mathbf{b})$이면 $[\mathbf{a}] = [\mathbf{b}]$, 곧 $\mathbf{a} \approx \mathbf{b}$이다. 고치기 한 번마다 (1)에 의해 닫힘은 동치이므로, 고치는 횟수에 대한 [[mathematical-induction|귀납법]]과 다이어그램의 동치의 (1)에 의해 $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{b})$이다.

**(3)** $\beta(\mathbf{a}) = \gamma\beta(\mathbf{b})\gamma^{-1}$이라 하자. $\gamma$를 나타내는 낱말 $\mathbf{g}$를 고르고, $\mathbf{g}$를 거꾸로 적으며 부호를 모두 바꾼 낱말을 $\bar{\mathbf{g}}$라 하면 $\beta(\bar{\mathbf{g}}) = \gamma^{-1}$이다. (2)에 의해 $\operatorname{clos}(\mathbf{a}) \sim \operatorname{clos}(\mathbf{g}\mathbf{b}\bar{\mathbf{g}})$이고, 닫힘 항목의 (3)에 의해 $\operatorname{clos}(\mathbf{g}\mathbf{b}\bar{\mathbf{g}})$는 $\operatorname{clos}(\mathbf{b}\bar{\mathbf{g}}\mathbf{g})$와 동형이다. $\beta(\mathbf{b}\bar{\mathbf{g}}\mathbf{g}) = \beta(\mathbf{b})$이므로 다시 (2)에 의해 이것은 $\operatorname{clos}(\mathbf{b})$와 동치이다.

**(4)** $\mathbf{a} = \mathbf{b}\,\sigma_n^{s}$, $D = \operatorname{clos}(\mathbf{a})$라 하고 $\mathbf{b}$의 길이를 $r$, $c = r + 1$이라 하자. $\mathbf{b}$의 글자는 자리 $n + 1$을 쓰지 않으므로 $n + 1$을 쓰는 교차점은 $c$뿐이다. $s = 1$이면 $c_o$가 자리 $n + 1$로 나가고 $c_u$가 그 자리로 들어오므로 $\nu(c_o) = c_u$이다. $s = -1$이면 $c_u$가 자리 $n + 1$로 나가고 $c_o$가 그 자리로 들어오므로 $\nu(c_u) = c_o$이다. 어느 경우에나 R1로 $D - \{c\}$를 얻는다.

성분의 수를 견준다. 땋임군의 (7)에 의해 $\beta(\mathbf{b})$를 $\mathfrak{B}_{n+1}$로 옮긴 것의 치환 $\pi$는 $n$ 이하의 수에서 $\operatorname{perm}(\beta(\mathbf{b}))$이고 $n + 1$을 고정한다. 그러므로 $\pi$의 궤도는 $\operatorname{perm}(\beta(\mathbf{b}))$의 궤도보다 하나 많다. $\operatorname{perm}(\beta(\mathbf{a})) = \pi \circ (n\ \ n{+}1)$이고 $n$과 $n + 1$은 $\pi$의 다른 궤도에 있으므로, [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]에 의해 이 치환의 궤도는 $\pi$보다 하나 적다. 따라서 $D$, $D - \{c\}$, $\operatorname{clos}(\mathbf{b})$의 성분의 수는 모두 같다. $r = 0$이면 $D - \{c\}$와 $\operatorname{clos}(\mathbf{b})$는 교차점이 없고 성분의 수가 같으므로 같다.

$r \ge 1$이라 하자. $Z = \{1, \dots, r\} \times \{1, \dots, n\}$에서 $(N_{\mathbf{a}})_{\downarrow Z} = N_{\mathbf{b}}$임을 보이자. $d < r$이면 $N_{\mathbf{a}}(d, j) = (d + 1, s_d(j))$는 $Z$에 있고 $N_{\mathbf{b}}(d, j)$이다. $d = r$이고 $l = s_r(j)$라 하면 $N_{\mathbf{a}}(r, j) = (c, l)$이다. $l \ne n$이면 다음은 $(1, l)$이다. $l = n$이면 다음은 $(1, n + 1)$이고, 이어 $(2, n + 1), \dots, (r, n + 1), (c, n + 1)$을 지나 $(1, n)$에 이른다. 두 경우 모두 처음 돌아오는 원소는 $(1, l) = N_{\mathbf{b}}(r, j)$이다. $A \cap Z$는 $\mathbf{b}$의 $A$이고 그 위의 $\eta$도 같다. (i)에서처럼 처음 돌아오는 치환의 (5)를 두 번 쓰면 $D - \{c\}$와 $\operatorname{clos}(\mathbf{b})$의 다음 통과가 같다. 부호도 같고, 성분의 수가 같으므로 교차점 없는 원의 개수도 같다. 따라서 $D - \{c\} = \operatorname{clos}(\mathbf{b})$이다.

**(5)** 모든 땋임은 어떤 낱말의 $\beta(\mathbf{b})$이다. (2)와 불변량의 정의에 의해 $J(\operatorname{clos}(\mathbf{b}))$는 $\beta(\mathbf{b})$로 정해진다. 첫 등식은 (3), 둘째 등식은 (4)이다. $\mathbf{b}$를 $n + 1$가닥 낱말로 본 것이 나타내는 땋임이 $\beta'$이기 때문이다.
:::

## 예시와 반례

:::example[$3$가닥 땋임으로 나타낸 세잎매듭]
$3$가닥 낱말 $\sigma_1\sigma_2\sigma_1\sigma_2$를 봅시다. 땋임 관계로 뒤의 세 글자 $\sigma_2\sigma_1\sigma_2$를 $\sigma_1\sigma_2\sigma_1$로 바꾸면 $\sigma_1\sigma_1\sigma_2\sigma_1$입니다. 마지막 $\sigma_1$을 앞으로 돌리면 $\sigma_1\sigma_1\sigma_1\sigma_2$이고, 이것은 $2$가닥 낱말 $\sigma_1\sigma_1\sigma_1$을 안정화한 것입니다. 따라서 닫힘은 오른손 세잎매듭의 다이어그램과 동치입니다. 쓴 움직임은 R3 하나와 R1 하나입니다.
:::

:::example[부호를 마음대로 고른 $\sigma_1^{s_1}\sigma_2^{s_2}\cdots\sigma_{n-1}^{s_{n-1}}$]
각 $s_i$가 $1$이거나 $-1$일 때 이 $n$가닥 낱말은 $n - 1$가닥 낱말 $\sigma_1^{s_1}\cdots\sigma_{n-2}^{s_{n-2}}$를 안정화한 것입니다. 되풀이하면 $1$가닥 빈 낱말에 이르고 그 닫힘은 $\bigcirc$입니다. 그러므로 부호를 어떻게 고르든 닫힘은 자명한 매듭 다이어그램입니다.
:::

:::counterexample[가닥을 늘리지 않고 글자 하나를 더한 것]
$2$가닥 낱말 $\sigma_1$에 $\sigma_1$을 하나 더하면 $\sigma_1\sigma_1$입니다. 앞의 닫힘은 매듭 다이어그램이고 뒤의 닫힘은 성분이 $2$개인 호프 연환이므로 동치가 아닙니다. 안정화에서 새 글자는 지금까지 쓰이지 않던 자리를 써야 합니다.
:::

:::counterexample[지수 합이 같고 닫힘이 모두 매듭이지만 동치가 아닌 두 땋임]
$3$가닥 낱말 $\sigma_1^{-1}\sigma_2$와 $\sigma_1^{-1}\sigma_2\sigma_1^{-1}\sigma_2$는 지수 합이 둘 다 $0$이고 치환의 궤도가 둘 다 하나입니다. 앞의 닫힘은 위의 예에 의해 자명한 매듭 다이어그램입니다. 뒤의 닫힘은 [[closure-of-a-braid-word|땋임 낱말의 닫힘]]의 (6)에 의해 8자 매듭의 다이어그램 $F$와 동형이고, [[jones-polynomial-examples|존스 다항식의 계산]]의 (3)에 의해 자명한 매듭 다이어그램이 아닙니다.
:::

## 확인 질문

:::check[닫힘이 동치인 $\mathfrak{B}_n$의 두 원소는 켤레인가?]
아닙니다. $\mathfrak{B}_2$의 $\sigma_1$과 $\sigma_1^{-1}$은 둘 다 $\mathfrak{B}_1$의 항등원을 안정화한 것이므로 닫힘이 모두 $\bigcirc$와 동치입니다. 그러나 지수 합이 $1$과 $-1$이고, 켤레인 두 원소는 준동형 $\operatorname{es}$의 값이 같으므로 켤레가 아닙니다.
:::

:::check[불변량 $J$가 성분의 수이면 $J_n(\beta)$는 무엇이고, 왜 안정화에서 바뀌지 않는가?]
$\operatorname{perm}(\beta)$의 궤도의 개수입니다. 안정화하면 수 $n + 1$이 하나 늘어 궤도가 하나 많아지지만, 호환 $(n\ \ n{+}1)$을 곱하면서 $n + 1$의 궤도가 $n$의 궤도와 합쳐져 다시 하나 줄어듭니다.
:::
