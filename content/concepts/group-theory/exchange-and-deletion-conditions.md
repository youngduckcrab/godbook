---
title: 교환 조건과 삭제 조건
title_en: The Exchange and Deletion Conditions
aliases: [콕세터 계의 교환 조건, 삭제 조건, 교환 성질, 삭제 성질, 부분낱말, exchange condition, deletion condition, exchange property, deletion property, subword]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 계에서 생성원을 곱해 길이가 줄면 낱말의 글자 하나가 지워지고, 가장 짧지 않은 낱말은 두 글자를 지워 줄일 수 있다. 되풀이하면 어떤 낱말에서든 글자를 지우기만 해서 가장 짧은 낱말을 얻는다. 생성원으로 끝나는 가장 짧은 낱말이 언제 있는지도 길이로 정해진다."
requires: [set, well-ordering-principle, mathematical-induction, even-and-odd, group, group-homomorphism, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, root-system-of-a-coxeter-group, length-and-positive-roots, reflections-and-strong-exchange]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, Proposition 1.7, p.13; Proposition 1.10, p.15; 9 Cosets of parabolic subgroups, Lemma 9.1, p.39"
    checked: original
    note: "(1)의 왼쪽에 곱하는 경우가 출처의 Proposition 1.7 이고 출처는 가장 짧은 표현만 다룬다. (5)는 Proposition 1.10 이다. 출처는 1.7 을 써서 (5)를 보이고, 이 항목은 음근이 되는 양근이 하나뿐이라는 것으로 보인다. 낱말에서 글자를 지워 가장 짧은 낱말을 얻는다는 것은 Lemma 9.1 에 있다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.3 Reduced Words and Weak Order, Exchange Property, Deletion Property, p.19"
    checked: original
    note: "출처는 두 조건을 Exchange Property 와 Deletion Property 라는 이름으로 진술하고, 증명은 다른 책으로 미룬다."
  - ref: geck-malle-reflection-groups
    loc: "2.2. Theorem 뒤의 문단, p.11"
    checked: original
    note: "출처는 교환 조건을 Exchange Condition 이라 부르며 정리의 귀결로 적는다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 교환 조건과 마쓰모토 정리의 증명, 예의 낱말 계산을 다시 따지고 설명 글의 거짓 문장을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], 낱말과 그 곱, 길이 $\operatorname{len}$, 가장 짧은 낱말은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 글자를 지우는 것은 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 것이다. $(W; s_1, \dots, s_n)$은 콕세터 계이다. 낱말 $i_1 \cdots i_k$에서 글자를 $0$개 이상 지운 낱말, 곧 $1 \le p_1 < \cdots < p_r \le k$인 정수의 열에 대한 $i_{p_1} \cdots i_{p_r}$을 $i_1 \cdots i_k$의 **부분낱말**(subword)이라 한다.

다음이 성립한다. $w \in W$이고 $i_1 \cdots i_k$는 곱이 $w$인 낱말이며, $i$, $j$는 $1$ 이상 $n$ 이하인 정수이다.

1. (**교환 조건**) $\operatorname{len}(s_iw) < \operatorname{len}(w)$이면 $s_iw$는 $i_1 \cdots i_k$에서 글자 하나를 지운 낱말의 곱이다. $\operatorname{len}(ws_i) < \operatorname{len}(w)$이면 $ws_i$는 $i_1 \cdots i_k$에서 글자 하나를 지운 낱말의 곱이다.
2. (**삭제 조건**) $i_1 \cdots i_k$가 가장 짧은 낱말이 아니면, 곧 $\operatorname{len}(w) < k$이면, 어떤 두 자리 $p < q$의 글자를 모두 지운 낱말의 곱이 $w$이다.
3. (부분낱말) $i_1 \cdots i_k$의 부분낱말 가운데 $w$의 가장 짧은 낱말이 있다. $k - \operatorname{len}(w)$는 짝수이다.
4. (끝 글자) $\operatorname{len}(ws_i) < \operatorname{len}(w)$인 것은 정확히 $w$의 가장 짧은 낱말 가운데 마지막 글자가 $i$인 것이 있을 때이다. $\operatorname{len}(s_iw) < \operatorname{len}(w)$인 것은 정확히 $w$의 가장 짧은 낱말 가운데 첫 글자가 $i$인 것이 있을 때이다.
5. (양쪽에서 곱하기) $\operatorname{len}(s_iws_j) = \operatorname{len}(w)$이고 $\operatorname{len}(s_iw) = \operatorname{len}(ws_j)$이면 $s_iw = ws_j$이다.
:::

:::english
Coxeter systems, words and their products, the length $\operatorname{len}$, reduced words, and the deletion of letters are as in their entries. $(W; s_1, \dots, s_n)$ is a Coxeter system. A word obtained from $i_1 \cdots i_k$ by deleting zero or more letters, that is, $i_{p_1} \cdots i_{p_r}$ for integers $1 \le p_1 < \cdots < p_r \le k$, is called a **subword** of $i_1 \cdots i_k$.

The following hold, where $w \in W$, $i_1 \cdots i_k$ is a word with product $w$, and $i$, $j$ are integers between $1$ and $n$.

(1) (**Exchange condition**) If $\operatorname{len}(s_iw) < \operatorname{len}(w)$, then $s_iw$ is the product of the word obtained from $i_1 \cdots i_k$ by deleting one letter. If $\operatorname{len}(ws_i) < \operatorname{len}(w)$, then $ws_i$ is the product of the word obtained from $i_1 \cdots i_k$ by deleting one letter.

(2) (**Deletion condition**) If $i_1 \cdots i_k$ is not reduced, that is, if $\operatorname{len}(w) < k$, then for some two places $p < q$ the word obtained by deleting both letters has product $w$.

(3) (Subwords) Some subword of $i_1 \cdots i_k$ is a reduced word of $w$. The number $k - \operatorname{len}(w)$ is even.

(4) (End letters) $\operatorname{len}(ws_i) < \operatorname{len}(w)$ if and only if some reduced word of $w$ has last letter $i$. $\operatorname{len}(s_iw) < \operatorname{len}(w)$ if and only if some reduced word of $w$ has first letter $i$.

(5) (Multiplying on both sides) If $\operatorname{len}(s_iws_j) = \operatorname{len}(w)$ and $\operatorname{len}(s_iw) = \operatorname{len}(ws_j)$, then $s_iw = ws_j$.
:::

## 직관

여행 일정에 쓸데없이 돌아가는 구간이 있다고 합시다. 보통은 일정을 처음부터 다시 짜야 더 짧은 길을 찾을 수 있습니다. 콕세터 군에서는 그럴 필요가 없습니다. 더 짧은 길이 있다면 지금 일정에서 두 구간을 빼기만 해도 같은 곳에 닿습니다. 새 길을 들여올 필요도, 순서를 바꿀 필요도 없습니다.

두 글자가 함께 지워지는 까닭은 두 글자가 같은 거울이기 때문입니다. 낱말을 읽으며 거울을 하나씩 넘어간다고 생각하면, 가장 짧지 않은 길은 어떤 거울을 두 번 넘습니다. 두 번 넘는 사이의 길을 그 거울에 비추어 접으면 그 두 번을 넘지 않아도 되고, 낱말에서는 그 두 글자가 사라집니다.

(4)는 길이를 하나 줄이는 생성원과 가장 짧은 낱말의 끝 글자가 같은 정보라는 것입니다. 가장 짧은 낱말은 여럿일 수 있고, 끝 글자도 여럿일 수 있습니다.

## 증명

:::idea
(1)은 강한 교환을 생성원에 쓴 것입니다. (2)는 앞에서부터 읽다가 처음으로 길이가 줄어드는 글자를 찾아 (1)을 씁니다. (3)은 (2)를 되풀이한 것입니다. (5)는 근으로 보면, 한 단순근의 반사가 음근으로 보내는 양근이 하나뿐이라는 것입니다.
:::

:::hint
$w_q = s_{i_1} \cdots s_{i_q}$로 두고 $\operatorname{len}(w_0), \operatorname{len}(w_1), \dots$를 보세요. 늘 $1$씩 늘기만 하면 $\operatorname{len}(w_k) = k$입니다.
:::

:::hint
(5)에서 $ws_j$가 $w$보다 길다고 합시다. $w^{-1}\alpha_i$는 양근인데 $s_jw^{-1}\alpha_i$는 음근입니다.
:::

:::proof
**(1)** $s_i$는 반사이므로 콕세터 계의 반사와 강한 교환의 (3)을 $t = s_i$에 쓴 것이다.

**(2)** $0 \le q \le k$에 대해 $w_q = s_{i_1} \cdots s_{i_q}$라 하자. $w_q = w_{q-1}s_{i_q}$이므로 $\operatorname{len}(w_q)$는 $\operatorname{len}(w_{q-1}) + 1$이거나 $\operatorname{len}(w_{q-1}) - 1$이다. 언제나 앞의 것이면 $\operatorname{len}(w) = \operatorname{len}(w_k) = k$가 되어 가정에 어긋난다. 따라서 $\operatorname{len}(w_{q-1}s_{i_q}) < \operatorname{len}(w_{q-1})$인 $q$가 있다. (1)을 $w_{q-1}$과 낱말 $i_1 \cdots i_{q-1}$에 쓰면, $w_q$는 이 낱말에서 어떤 $p$번째 글자를 지운 낱말의 곱이다($1 \le p \le q - 1$). 뒤에 $i_{q+1} \cdots i_k$를 이어 붙이면 $w$는 $p$번째와 $q$번째 글자를 지운 낱말의 곱이다.

**(3)** $i_1 \cdots i_k$의 부분낱말 가운데 곱이 $w$인 것은 자기 자신이 있으므로 적어도 하나이다. 그 가운데 길이가 가장 작은 것을 잡으면 (2)에 의해 가장 짧은 낱말이다. 아니라면 두 글자를 더 지운 부분낱말도 곱이 $w$이기 때문이다. 또 $(-1)^k = \varepsilon(w) = (-1)^{\operatorname{len}(w)}$이므로 $k - \operatorname{len}(w)$는 짝수이다.

**(4)** $\operatorname{len}(ws_i) < \operatorname{len}(w)$이면 $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$이다. $ws_i$의 가장 짧은 낱말 끝에 $i$를 붙이면 곱이 $w$이고 길이가 $\operatorname{len}(w)$이다. 거꾸로 가장 짧은 낱말 $i_1 \cdots i_k$에서 $i_k = i$이면 $ws_i$는 $i_1 \cdots i_{k-1}$의 곱이므로 길이가 $k - 1$ 이하이다. 왼쪽도 같다.

**(5)** 먼저 $\operatorname{len}(ws_j) = \operatorname{len}(w) + 1$이라 하자. $\operatorname{len}(s_iw) = \operatorname{len}(w) + 1$이므로 길이와 뒤집히는 양근의 (2)에 의해 $w^{-1}\alpha_i \in \Phi^+$이다. $\operatorname{len}(s_i(ws_j)) = \operatorname{len}(ws_j) - 1$이므로 $s_jw^{-1}\alpha_i = (ws_j)^{-1}\alpha_i \in \Phi^-$이다. $s_j$가 음근으로 보내는 양근은 $\alpha_j$뿐이므로([[root-system-of-a-coxeter-group|콕세터 군의 근]]의 (3)) $w^{-1}\alpha_i = \alpha_j$, 곧 $w\alpha_j = \alpha_i$이다. 같은 항목의 (5)에 의해 $ws_jw^{-1} = s_i$이고 $s_iw = ws_j$이다.

이제 $\operatorname{len}(ws_j) = \operatorname{len}(w) - 1$이라 하고 $w' = ws_j$로 두자. $\operatorname{len}(w's_j) = \operatorname{len}(w) = \operatorname{len}(w') + 1$이고 $\operatorname{len}(s_iw') = \operatorname{len}(s_iws_j) = \operatorname{len}(w) = \operatorname{len}(w') + 1$이다. 또 $\operatorname{len}(s_iw's_j) = \operatorname{len}(s_iw) = \operatorname{len}(ws_j) = \operatorname{len}(w')$이다. 따라서 앞의 경우를 $w'$에 쓸 수 있고 $s_iw' = w's_j$, 곧 $s_iws_j = w$이다. 양변의 오른쪽에 $s_j$를 곱하면 $s_iw = ws_j$이다.
:::

## 예시와 반례

:::example[두 글자를 지우기]
$m(1, 2) = m(2, 3) = 3$, $m(1, 3) = 2$에서 낱말 $1\,2\,3\,1\,2\,1$은 가장 짧은 낱말이고, 그 곱은 모든 양근 여섯 개를 뒤집습니다. 끝에 글자를 하나 더 붙인 $1\,2\,3\,1\,2\,1\,3$은 가장 짧지 않습니다. 첫 글자 $1$과 마지막 글자 $3$을 지운 $2\,3\,1\,2\,1$의 곱이 글자 일곱 개짜리 낱말의 곱과 같습니다. 지워진 두 글자의 번호가 달라도 된다는 것을 눈여겨봅시다. 번호는 다르지만 낱말 안에서 두 글자가 넘는 거울은 같습니다.
:::

:::example[양쪽에서 곱하기]
$m(1, 2) = 3$에서 $w = s_1 s_2$, $i = 2$, $j = 1$이라 합시다. $s_2 w = s_2 s_1 s_2$와 $ws_1 = s_1 s_2 s_1$의 길이는 모두 $3$이고 $s_2 ws_1 = s_2 s_1 s_2 s_1 = s_1 s_2$의 길이는 $2$이므로 (5)의 가정이 성립합니다. 결론 $s_2 s_1 s_2 = s_1 s_2 s_1$은 땋임 관계입니다.
:::

:::counterexample[글자 하나만 지워서는 안 된다]
(2)에서 두 글자를 한 글자로 바꿀 수 없습니다. 글자를 하나 지우면 부호 준동형의 값이 바뀌므로 곱은 결코 $w$가 아닙니다. 반면 (1)에서는 곱이 $w$가 아니라 $s_iw$로 바뀌므로 하나만 지웁니다.
:::

:::counterexample[교환 조건이 없는 생성원]
군 $\mathbb{Z}_2 \times \mathbb{Z}_2 = \{1, a, b, ab\}$를 제곱이 $1$인 세 원소 $a$, $b$, $c = ab$로 생성합시다. $w = a$의 가장 짧은 낱말은 글자 하나이고, $bw = c$의 길이도 $1$입니다. 생성원을 곱했는데 길이가 그대로이므로 이 세 원소는 콕세터 계를 이루지 않습니다. 낱말에서 글자를 지워 $bw$를 얻을 수도 없습니다. $a$에서 글자 하나를 지운 빈 낱말의 곱은 $1$이고 $c$가 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{len}(s_iw) < \operatorname{len}(w)$이고 $\operatorname{len}(s_jw) < \operatorname{len}(w)$이며 $i \ne j$이면 $w$의 가장 짧은 낱말은 둘 이상인가?]
그렇습니다. (4)에 의해 첫 글자가 $i$인 것과 첫 글자가 $j$인 것이 하나씩은 있고, 첫 글자가 다르므로 다른 낱말입니다.
:::

:::check[$w$의 가장 짧은 낱말에 글자 $3$이 없으면, $w$의 다른 낱말에서 $3$을 모두 지워도 곱이 $w$인가?]
그렇지 않습니다. $m(1, 2) = m(1, 3) = m(2, 3) = 3$에서 $s_1$은 낱말 $3\,1\,3\,1\,3$의 곱입니다. $s_3 s_1 s_3 = s_1 s_3 s_1$이므로 $s_3 s_1 s_3 \cdot s_1 s_3 = s_1 s_3 s_1 s_1 s_3 = s_1$이기 때문입니다. $3$을 모두 지우면 $1\,1$이고 곱은 $1$입니다. (3)은 알맞은 글자를 골라 지울 수 있다는 것이지, 아무 글자나 지워도 된다는 것이 아닙니다.
:::
