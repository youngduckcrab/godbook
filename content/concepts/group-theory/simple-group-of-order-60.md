---
title: 원소가 60개인 단순군
title_en: The Simple Group of Order 60
aliases: [원소가 60개인 단순군은 A₅뿐이다, 위수 60인 단순군, uniqueness of the simple group of order 60, A5 is the unique simple group of order 60]
kind: theorem
field: group-theory
msc: ["20D05", "20D06"]
level: undergrad
summary: 원소가 60개인 단순군은 모두 교대군 A₅와 동형이다. 실로우 정리로 부분군의 지표가 5 이상임을 보이고, 실로우 2-부분군의 개수를 따져 지표가 정확히 5인 부분군을 찾으면 그 잉여류 다섯 개 위의 작용이 동형을 준다. 이런 군에는 실로우 부분군이 소수 2, 3, 5마다 5개, 10개, 6개 있다. 원소가 60개인 군은 가해군이거나 A₅와 동형이다.
requires: [simple-group, solvable-group, alternating-group, group-isomorphism, sylow-subgroup, lagrange-theorem, congruence-modulo-n, order-of-an-element, core-of-a-subgroup, third-sylow-theorem, second-sylow-theorem, simple-groups-of-order-less-than-60, order-of-symmetric-group, order-divides-group-order, subgroup-examples, group-of-order-p-squared, centralizer-and-normalizer, subset-of-finite-set, conjugacy-classes-of-s5-and-a5, group-action-examples, orbit-stabilizer-theorem, first-sylow-theorem, cycle-permutation, simplicity-of-alternating-group, symmetric-group-is-not-solvable, solvable-subgroups-and-images, quotient-group, external-direct-product]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절의 소절 Keeping it Simple (subsec-simple), Theorem 'A₅ the Unique Simple Group of Order 60' (thm-simple-60)와 그 증명, source/main.ptx:8372–8440, 이어지는 remark, 8442–8448"
    checked: original
    note: "정리는 (3)의 진술이다. 출처의 증명은 원소가 5개인 집합 위의 자명하지 않은 작용을 찾으면 된다고 한 뒤, 원소가 4개 이하인 집합 위에는 자명하지 않은 작용이 없다는 것으로 n₂ 를 5 또는 15 로, n₃ 을 10 으로, n₅ 를 6 으로 좁히고, n₂ = 15 이면 원소를 세어 자명하지 않게 만나는 두 실로우 2-부분군을 찾아 그 교집합의 정규화 부분군이 원소를 12개 갖는다고 한다. 이 항목의 증명도 같은 길이고, '작용이 없다'를 부분군의 지표가 5 이상이라는 꼴로 쓴다. 출처는 n₃ ≠ 4 를 적을 자리에 '|Syl₄(G)| ≠ 4' 로 적었다(줄 8414). A₅ 가 S₅ 의 원소가 60개인 하나뿐인 부분군이라는 사실 대신 이 항목은 상이 A₅ 에 들어 있다는 것을 쓴다. remark 는 실제로 일어나는 것이 n₂ = 5 이고, 다섯 부분군이 V = {e, (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} 와 그 켤레라는 것, 위수가 2 인 원소가 15개라는 것을 적는다. 다섯 부분군이 실로우 2-부분군 전체라는 것은 'It's not hard to see' 라고만 하고 증명하지 않는다. 이 항목의 (1)의 n₂ = 5 와 확인 질문 '증명에서 다룬 n₂ = 15인 경우는 실제로 일어나는가?'가 그 내용이다. 확인 질문 '원소가 60개인 단순군은 원소가 네 개인 집합에 어떻게 작용하는가?'는 출처의 증명에 있는 관찰이다."
  - ref: macdonald-modern-algebra
    loc: "Simple Groups 절의 소절 A Wealth of Problems on Simple Groups (subsec-simple-qual) 의 원소가 60개인 단순군과 30개인 군에 관한 연습문제와 풀이, source/main.ptx:8547–8587; Qualifying Exams 부록, January 2019 절의 Section I: Group Theory, Problem 3, source/main.ptx:27741–27781"
    checked: original
    note: "두 곳은 같은 문제이다. 첫째 물음은 원소가 60개인 단순군에서 위수가 5 인 원소의 개수이고, 풀이는 n₅ = 6 에서 24 를 얻는다. (1)의 일부이다."
  - ref: judson-abstract-algebra
    loc: "15.2절 Examples and Applications, Example 15.9, p.184, Example 15.19, p.186; 15.5절 A Project, 1번, p.189"
    checked: original
    note: "Example 15.9 는 A₅ 의 실로우 5-부분군이 정확히 여섯임을 실로우 정리로 보인다. (1)의 n₅ = 6 이고, 예시 'A₅의 원소가 10개인 부분군'의 출발점이다. Example 15.19 는 원소가 48개인 군에서 두 실로우 2-부분군의 교집합의 정규화 부분군이 군 전체임을 보인다. 이 항목의 증명에서 n₂ = 15 인 경우를 다루는 방법과 같은 발상이다. 15.5절의 1번은 |G| ≤ 60 인 단순군을 모두 찾으라는 과제이고, |G| = 60 인 부분의 답이 (3)이다."
  - ref: chen-napkin
    loc: "Find all groups 장의 마지막 문제, tex/H113/sylow.tex:382–402"
    checked: original
    note: "출처는 S₅ 가 원소가 여섯인 집합에 충실하고 추이적으로 작용할 수 있는지를 묻고, 풀이 자리에는 다른 곳의 풀이로 가는 주소만 적는다. 예시 'A₅의 원소가 10개인 부분군'은 A₅ 가 실로우 5-부분군 여섯에 추이적으로 작용하는 모습을 본다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
단순군은 [[simple-group|단순군]], 가해군은 [[solvable-group|가해군]], 교대군 $A_5$는 [[alternating-group|교대군]], 동형 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 실로우 $p$-부분군과 그 개수 $n_p$는 [[sylow-subgroup|실로우 p-부분군]], 지표 $[G : H]$는 [[lagrange-theorem|라그랑주 정리]], 합동은 [[congruence-modulo-n|합동]], 원소의 위수는 [[order-of-an-element|원소의 위수]]의 것이다. $G$가 $|G| = 60$인 유한군이라 하자.

1. (실로우 부분군의 개수) $G$가 단순군이면 $n_2 = 5$, $n_3 = 10$, $n_5 = 6$이다. 또 $G$에는 위수가 $3$인 원소가 $20$개, 위수가 $5$인 원소가 $24$개 있다.
2. (부분군의 지표) $G$가 단순군이고 $H$가 $H \ne G$인 $G$의 부분군이면 $[G : H] \ge 5$이고 $|H| \le 12$이다. $[G : H] = 5$이고 $|H| = 12$인 부분군 $H$가 있다.
3. (하나뿐이다) $G$가 단순군이면 $G \cong A_5$이다.
4. (판정) 다음 세 조건은 서로 동치이다.
   - (i) $G$는 단순군이다.
   - (ii) $G$는 가해군이 아니다.
   - (iii) $G \cong A_5$이다.
:::

:::english
Let $G$ be a finite group with $|G| = 60$.

1. (Numbers of Sylow subgroups) If $G$ is simple, then $n_2 = 5$, $n_3 = 10$ and $n_5 = 6$. Moreover $G$ has $20$ elements of order $3$ and $24$ elements of order $5$.
2. (Indices of subgroups) If $G$ is simple and $H$ is a subgroup of $G$ with $H \ne G$, then $[G : H] \ge 5$ and $|H| \le 12$. There is a subgroup $H$ with $[G : H] = 5$ and $|H| = 12$.
3. (Uniqueness) If $G$ is simple, then $G \cong A_5$.
4. (Criterion) The following three conditions are equivalent.
   - (i) $G$ is simple.
   - (ii) $G$ is not solvable.
   - (iii) $G \cong A_5$.
:::

## 직관

$A_5$는 다섯 개의 점을 옮기는 군입니다. 원소가 $60$개인 단순군 $G$가 $A_5$와 같은 군이라는 것을 보이려면 $G$가 옮길 다섯 개의 대상을 $G$ 안에서 찾아야 합니다. 지표가 $5$인 부분군 $H$가 있으면 잉여류 다섯 개가 그 대상입니다. $G$가 단순군이라 이 작용에서 정보가 사라지지 않고, $G$는 $A_5$ 안에 그대로 들어갑니다. 원소의 개수가 같으므로 $G$는 $A_5$ 전체가 됩니다.

그래서 할 일은 지표가 $5$인 부분군을 찾는 것입니다. 지표가 $2$, $3$, $4$인 부분군은 있을 수 없습니다. 그런 부분군이 있으면 $G$가 원소가 $24$개 이하인 대칭군 안에 들어가야 하기 때문입니다. 실로우 $2$-부분군이 다섯이면 그 하나의 정규화 부분군이 바로 지표가 $5$인 부분군입니다. 실로우 정리만으로는 $n_2 = 15$일 가능성이 남는데, 이때는 원소가 너무 많아지지 않으려면 어떤 두 실로우 $2$-부분군이 겹쳐야 하고, 겹친 부분의 정규화 부분군이 지표가 $5$인 부분군이 됩니다.

$n_2 = 15$는 마지막에 보면 일어나지 않는 경우입니다. $G$가 $A_5$와 동형임을 알고 나서 $A_5$ 안에서 세어 보면 $n_2 = 5$입니다. 다섯 개의 실로우 $2$-부분군은 다섯 개의 점과 짝을 이룹니다. 점 하나를 고정하고 나머지 네 점을 두 쌍으로 나누어 맞바꾸는 치환 셋과 항등치환이 하나의 실로우 $2$-부분군입니다.

## 증명

:::idea
먼저 단순군에서 부분군의 지표가 $5$ 이상임을 보이고, 그것으로 $n_3$과 $n_5$를 정합니다. $n_2$는 $5$이거나 $15$인데 어느 경우에도 지표가 $5$인 부분군이 있습니다. 그 부분군의 잉여류 위의 작용으로 (3)을 얻고, $n_2 = 5$는 $A_5$에서 직접 셉니다. (4)는 앞 항목에서 나옵니다.
:::

:::hint
$H \ne G$이고 지표가 $n$이면 $60$이 $n!$을 나누어야 합니다. $n$이 $2$, $3$, $4$일 수 있을까요?
:::

:::hint
$n_2 = 15$이면 서로 다른 두 실로우 $2$-부분군 $P_1$, $P_2$ 가운데 $P_1 \cap P_2 \ne \{e\}$인 것이 있습니다. $P_1$과 $P_2$는 아벨군입니다. $P_1 \cap P_2$의 정규화 부분군은 얼마나 클까요?
:::

:::proof
$G$의 항등원을 $e$로 쓴다. $60 = 2^2 \cdot 15 = 3 \cdot 20 = 5 \cdot 12$이므로 [[sylow-subgroup|실로우 p-부분군]]의 쌍 $(r, m)$은 $p = 2, 3, 5$에서 차례로 $(2, 15)$, $(1, 20)$, $(1, 12)$이다. 아래에서 (4)의 증명 앞까지 $G$는 단순군이다. $60$은 소수가 아니므로 [[simple-group|단순군]]의 (3)에 의해 $G$는 아벨군이 아니고, 같은 항목의 (5)에 의해 $n_2$, $n_3$, $n_5$는 모두 $1$이 아니다.

**지표의 하한.** $H$가 $H \ne G$인 $G$의 부분군이고 $n = [G : H]$라 하자. [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)에 의해 $n \ge 2$이고 $60 \mid n!$이다. $2! = 2$, $3! = 6$, $4! = 24$는 $60$보다 작은 양수라서 $60$으로 나누어떨어지지 않으므로 $n \ge 5$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $60 = n \cdot |H| \ge 5|H|$이고, 따라서 $|H| \le 12$이다. (2)의 첫 문장이 보여졌다.

**$n_5$와 $n_3$.** [[third-sylow-theorem|실로우 제3 정리]]의 (1), (2)를 쓴다. $n_5$는 $12$의 양의 약수 $1$, $2$, $3$, $4$, $6$, $12$ 가운데 $5$를 법으로 $1$과 합동인 것이므로 $1$이거나 $6$이고, $n_5 \ne 1$이므로 $n_5 = 6$이다. $n_3$은 $20$의 양의 약수 $1$, $2$, $4$, $5$, $10$, $20$ 가운데 $3$을 법으로 $1$과 합동인 것이므로 $1$, $4$, $10$ 가운데 하나이고 $1$은 아니다. $P$가 실로우 $3$-부분군이면 [[second-sylow-theorem|실로우 제2 정리]]의 (3)에 의해 $n_3 = [G : N_G(P)]$이다. $n_3 \ne 1$이므로 $N_G(P) \ne G$이고, 지표의 하한에 의해 $n_3 \ge 5$이다. 따라서 $n_3 = 10$이다.

[[simple-groups-of-order-less-than-60|원소가 60개보다 적은 단순군]]의 (1)에 의해 $G$에는 위수가 $5$인 원소가 $4 \cdot 6 = 24$개, 위수가 $3$인 원소가 $2 \cdot 10 = 20$개 있다.

**지표가 $5$인 부분군.** $n_2$는 $15$의 양의 약수 $1$, $3$, $5$, $15$ 가운데 하나이고 $1$이 아니다. $P$가 실로우 $2$-부분군이면 $n_2 = [G : N_G(P)]$이고, $N_G(P) \ne G$이므로 지표의 하한에 의해 $n_2 \ge 5$이다. 곧 $n_2 = 5$이거나 $n_2 = 15$이다.

*$n_2 = 5$인 경우.* $N_G(P)$의 지표가 $5$이다.

*$n_2 = 15$인 경우.* 서로 다른 실로우 $2$-부분군의 교집합이 모두 $\{e\}$라고 가정해 보자. 그러면 열다섯 개의 집합 $P - \{e\}$는 원소를 $3$개씩 갖고 둘씩 서로소이므로, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (7)에 의해 그 합집합은 원소를 $15 \cdot 3 = 45$개 갖는다. 이 원소들의 위수는 $4$의 약수이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)) $3$도 $5$도 아니다. 위수가 $3$이거나 $5$인 원소 $44$개를 더하면 $G$의 원소가 $89$개 이상이 되어 $|G| = 60$과 어긋난다. 따라서 $P_1 \ne P_2$이고 $K = P_1 \cap P_2 \ne \{e\}$인 실로우 $2$-부분군 $P_1$, $P_2$가 있다.

$K$는 $P_1$과 $P_2$의 부분군이다([[subgroup-examples|부분군의 예와 교집합]]의 (4)). $|P_1| = 2^2$이므로 [[group-of-order-p-squared|위수 p²인 군]]의 (1)에 의해 $K$는 군 $P_1$의 정규부분군이고, 마찬가지로 군 $P_2$의 정규부분군이다. $C = N_G(K)$로 두면 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (3)에 의해 $P_1 \subseteq C$이고 $P_2 \subseteq C$이다. $P_1$은 $C$의 부분군이므로 $|C|$는 $4$의 배수이다. $P_1 = C$라면 $P_2 \subseteq P_1$이고 두 집합의 원소가 똑같이 $4$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $P_1 = P_2$가 되어 어긋난다. 따라서 $|C| > 4$이다. $K \ne \{e\}$이고 $|K| \le 4 < 60$이므로 $K$는 단순군 $G$의 정규부분군이 아니고, 중심화 부분군과 정규화 부분군의 (4)에 의해 $C \ne G$이다. 지표의 하한에 의해 $|C| \le 12$이다. $|C|$는 $4$보다 크고 $12$ 이하인 $4$의 배수이므로 $8$이거나 $12$인데, $60$의 약수여야 하므로 $|C| = 12$이고 $[G : C] = 5$이다.

두 경우 모두 지표가 $5$이고 원소가 $12$개인 부분군이 있다. (2)가 보여졌다.

**(3).** $H$가 지표가 $5$인 $G$의 부분군이라 하자. $G$는 아벨군이 아닌 단순군이므로 부분군에 들어 있는 가장 큰 정규부분군의 (4)에 의해 $G$는 $A_5$의 어떤 부분군 $L$과 동형이다. [[group-isomorphism|군의 동형]]의 (3)의 (iii)에 의해 $|L| = 60$이고, [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (2)에 의해 $|A_5| = 60$이므로 유한집합의 부분집합의 (2)에 의해 $L = A_5$이다. 따라서 $G \cong A_5$이다.

**(1)의 $n_2 = 5$.** 먼저 $A_5$에서 센다. $A_5$는 $X = \{1, 2, 3, 4, 5\}$에 $\sigma \cdot x = \sigma(x)$로 작용한다([[group-action-examples|군의 작용의 예]]의 (2)). $T = \{\sigma \in A_5 : \sigma(5) = 5\}$를 $5$의 안정자라 하자. $a \in X$가 $5$와 다르면 $5$와 $a$가 아닌 $b \in X$를 잡아 $(5\ a\ b) \in A_5$가 $5$를 $a$로 보내므로, $5$의 궤도는 $X$이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해 $|T| = 12$이다.

$T$의 원소 가운데 $a, b, c, d$가 서로 다른 $(a\ b)(c\ d)$ 꼴인 것 전체의 집합을 $D$라 하자. 이런 치환은 $a, b, c, d$를 모두 움직이므로 $\{a, b, c, d\} = \{1, 2, 3, 4\}$이고, $1$의 짝을 정하면 치환이 정해지므로
$$
\begin{aligned}
D = \{&(1\ 2)(3\ 4),\ (1\ 3)(2\ 4), \\
&(1\ 4)(2\ 3)\}
\end{aligned}
$$
이다. $4 \mid 12$이므로 [[first-sylow-theorem|실로우 제1 정리]]의 (3)에 의해 원소가 $4$개인 $T$의 부분군 $Q$가 있다. $Q$의 원소의 위수는 $4$의 약수이다. S₅ 와 A₅ 의 켤레류의 (1), (2)에 의해 $A_5$의 원소는 항등치환 $i$이거나 $(a\ b)(c\ d)$ 꼴이거나 길이가 $3$ 또는 $5$인 순환치환이고, 뒤의 둘은 위수가 $3$, $5$이다([[cycle-permutation|순환치환]]). 따라서 $Q \subseteq \{i\} \cup D$이고, 두 집합의 원소가 모두 $4$개이므로 $Q = \{i\} \cup D$이다.

$\sigma \in T$이면 $\sigma Q\sigma^{-1}$도 원소가 $4$개인 $T$의 부분군이므로(군의 작용의 예의 (6)) 같은 까닭으로 $\{i\} \cup D = Q$이다. 곧 $T \subseteq N$이다. 여기서 $N$은 $A_5$에서 $Q$의 정규화 부분군이다. $Q$는 $A_5$의 실로우 $2$-부분군이고, $A_5$는 [[simplicity-of-alternating-group|교대군의 단순성]]의 (1)에 의해 단순군이므로 앞에서 보인 것을 $A_5$에 쓰면 $[A_5 : N] = n_2(A_5) \ge 5$이다. 한편 $T \subseteq N$이므로 $|N| \ge 12$이고 $[A_5 : N] \le 5$이다. 따라서 $n_2(A_5) = 5$이다.

이제 $\varphi : G \to A_5$가 (3)의 동형사상이라 하자. 군의 동형의 (3)의 (iv)에 의해 $P$가 원소가 $4$개인 $G$의 부분군이면 $\varphi(P)$는 원소가 $4$개인 $A_5$의 부분군이고, $\varphi$의 역함수에 대해서도 마찬가지이다. 따라서 $P$를 $\varphi(P)$로 보내는 함수 $\operatorname{Syl}_2(G) \to \operatorname{Syl}_2(A_5)$는 전단사이고 $n_2(G) = 5$이다.

**(4).** 이제 $G$는 $|G| = 60$인 유한군이고 단순군이라고 가정하지 않는다.

*(i)이면 (iii)이다.* (3)이다.

*(iii)이면 (ii)이다.* [[symmetric-group-is-not-solvable|대칭군은 가해군이 아니다]]의 (3)에 의해 $A_5$는 가해군이 아니고, [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (3)에 의해 $G$도 가해군이 아니다.

*(ii)이면 (i)이다.* 대우를 보인다. $G$가 단순군이 아니라고 하자. $G \ne \{e\}$이므로 단순군의 (1)에 의해 $N \ne \{e\}$이고 $N \ne G$인 $G$의 정규부분군 $N$이 있다. $1 < |N| < 60$이고, [[quotient-group|몫군]]의 (5)에 의해 $60 = |G/N| \cdot |N|$이므로 $|G/N| < 60$이다. 원소가 60개보다 적은 단순군의 (3)에 의해 $N$과 $G/N$은 가해군이고, 가해군의 부분군과 준동형상의 (5)에 의해 $G$는 가해군이다.
:::

## 예시와 반례

:::example[A₅의 원소가 10개인 부분군]
$G = A_5$에서 $n_5 = 6$이므로, 실로우 $5$-부분군 $P$의 정규화 부분군 $N_G(P)$는 지표가 $6$이고 원소가 $10$개입니다. [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (4)를 이 부분군에 쓰면 $A_5$는 $A_6$의 한 부분군과 동형입니다. 이 부분군은 여섯 개의 실로우 $5$-부분군을 옮기는 모습이라서, 여섯 점 가운데 어느 점도 고정하지 않고 어느 점이든 다른 점으로 보낼 수 있습니다. $A_6$ 안에서 $6$을 고정하는 짝치환 전체도 $A_5$와 동형이지만, 이것은 점 $6$을 고정하므로 앞의 부분군과 다릅니다.
:::

:::counterexample[원소가 60개라고 해서 모두 단순군은 아니다]
$G = A_4 \times \mathbb{Z}_5$는 원소를 $12 \cdot 5 = 60$개 갖습니다([[external-direct-product|두 군의 직곱]]의 (3)). $A_4 \times \{[0]\}$은 $\{e\}$도 $G$도 아닌 정규부분군이므로 $G$는 단순군이 아니고, (4)에 의해 가해군입니다. (2)의 결론도 성립하지 않습니다. [[alternating-group|교대군]]의 (6)의 부분군 $V$로 만든 $V \times \mathbb{Z}_5$는 원소가 $20$개이고 지표가 $3$인 부분군입니다.
:::

## 확인 질문

:::check[증명에서 다룬 n₂ = 15인 경우는 실제로 일어나는가?]
일어나지 않습니다. (1)에 의해 원소가 $60$개인 단순군에서는 언제나 $n_2 = 5$입니다. 증명에서 이 경우를 다룬 것은 그 단계에서 실로우 정리와 지표의 하한만으로는 $15$를 없앨 수 없었기 때문입니다. $G \cong A_5$임을 안 뒤에는 두 실로우 $2$-부분군이 겹치지 않는다는 것도 알 수 있습니다. $A_5$에서 위수가 $2$인 원소는 $15$개이고, 그 하나하나가 어떤 실로우 $2$-부분군에 들어 있습니다. 다섯 부분군에서 항등원을 뺀 집합은 원소를 $3$개씩 가지므로, 합집합의 원소가 $15$개가 되려면 둘씩 서로소여야 합니다.
:::

:::check[원소가 60개인 단순군은 원소가 네 개인 집합에 어떻게 작용하는가?]
자명하게 작용합니다. 한 점의 안정자를 $H$라 하면 궤도의 원소의 개수는 $[G : H]$이고 $4$ 이하입니다. $H \ne G$이면 (2)에 의해 $[G : H] \ge 5$이므로 어긋납니다. 따라서 모든 점의 안정자가 $G$이고, 모든 원소가 모든 점을 고정합니다.
:::
