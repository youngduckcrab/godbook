---
title: 반단순 리 대수의 동형 정리
title_en: Isomorphism Theorem for Semisimple Lie Algebras
aliases: [근계가 같은 반단순 리 대수의 동형, 슈발레 대합, 카르탕 행렬이 리 대수를 정한다, isomorphism theorem, Chevalley involution]
kind: theorem
field: lie-groups
msc: ["17B20", "17B40"]
level: undergrad
summary: 두 복소 반단순 리 대수의 카르탕 행렬이 같으면 단순근 벡터 생성원을 생성원으로 보내는 동형사상이 정확히 하나 있다. 따라서 근계가 동형인 두 반단순 리 대수는 동형이다.
requires: [root-space-decomposition, sl2-triple-of-a-root, root-system-of-a-semisimple-lie-algebra, root-system, base-of-a-root-system, simple-root-vector-generators, dimension-over-a-field, lie-algebra, radical-of-a-lie-algebra, toral-subalgebra, cartan-matrix-of-a-root-system, simplicity-and-irreducible-root-systems, ideals-and-centralizers-in-a-lie-algebra, direct-sum-of-lie-algebras, decomposition-into-simple-ideals, cartan-matrix-determines-the-root-system, irreducible-root-system]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.7 Lusztig’s canonical basis, Theorem 2.7.14, p.109–110, Example 2.7.15, p.110, Exercise 2.7.17, p.112; Chapter 3, 3.2 Finite root systems, Exercise 3.2.19 의 (b), p.135"
    checked: original
    note: "Theorem 2.7.14 가 (1)이고 Example 2.7.15 가 (3)이다. 증명은 다르다. 출처는 앞에서 만든 표준기저에 관한 생성원의 행렬이 카르탕 행렬만으로 정해진다는 것을 쓴다. 이 항목은 직합 안에서 생성원의 짝이 생성하는 부분 리 대수를 잡고, 그것이 두 성분 사이의 동형사상의 그래프임을 보인다. Exercise 2.7.17 은 동형 정리를 쓰지 않고 표준기저에서 슈발레 대합을 바로 만들게 한다. Exercise 3.2.19 의 (b)는 딘킨 도형의 대칭에서 생성원의 자리를 바꾸는 자기동형을 얻으며, 예 '단순근의 자리를 바꾸는 동형사상' 과 같은 발상이다. 그 문제는 서로 바뀌는 두 꼭짓점이 이어져 있지 않다고 가정하므로 예의 A₂ 형은 들어가지 않는다."
  - ref: etingof-lie-groups
    loc: "24절 Construction of a semisimple Lie algebra from a Dynkin diagram, 24.2 The Serre presentation for semisimple Lie algebras, Theorem 24.2, p.123–125, Corollary 24.4, p.125; 40.1 Automorphisms of semisimple Lie algebras, Remark 40.2 다음의 글, p.203"
    checked: original
    note: "단순 리 대수가 딘킨 도형으로 정해진다는 결론이 이 정리의 따름이다. 출처는 생성원과 세르 관계식으로 된 표시에서 이것을 얻는다. 40.1절은 딘킨 도형의 자기동형이 e_i, f_i, h_i 의 자리를 바꾸는 리 대수의 자기동형을 준다고 적는다. 예 '단순근의 자리를 바꾸는 동형사상' 은 그 A₂ 형의 경우이다."
  - ref: geck-construction-of-semisimple-lie-algebras
    loc: "Section 4, Remark 4.8, p.9"
    checked: original
    note: "근계에서 만든 리 대수에서 (3)의 슈발레 대합을 얻는 다른 길이다. 공간의 기저에서 근의 부호를 바꾸는 사상 ω 로 켤레를 취한다. 이 항목은 동형 정리에서 얻으므로 L 이 어떻게 주어졌는지와 상관없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
근의 집합과 근 공간 $L_\alpha$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$는 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], 리 대수의 근계와 그것이 놓인 실벡터공간 $E = \operatorname{span}_{\mathbb{R}} \Phi$는 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], 근계의 동형사상은 [[root-system|근계]], 밑은 [[base-of-a-root-system|근계의 밑]], 단순근 벡터 생성원은 [[simple-root-vector-generators|단순근 벡터로 된 생성원]]의 것이다.

$L$과 $L'$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$와 $\mathfrak{t}'$이 각각 $L$과 $L'$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. $\{0_L\}$도 허락한다. $\Phi$와 $\Phi'$을 $\mathfrak{t}$에 관한 $L$의 근계와 $\mathfrak{t}'$에 관한 $L'$의 근계라 하고, 이들이 놓인 공간을 $E$, $E'$이라 하자. 다음이 성립한다.

1. (동형 정리) $\Phi$의 밑 $\{\alpha_1, \dots, \alpha_\ell\}$과 $\Phi'$의 밑 $\{\alpha'_1, \dots, \alpha'_\ell\}$의 원소의 개수가 같고(각각 서로 다르게 늘어놓았다) 모든 $i$, $j$에서
   $$
   \alpha_j(h_{\alpha_i}) = \alpha'_j(h_{\alpha'_i})
   $$
   라 하자. $\ell \ge 1$이면 이것은 두 [[cartan-matrix-of-a-root-system|카르탕 행렬]]이 같다는 뜻이다. $e_i$, $f_i$와 $e'_i$, $f'_i$가 이 단순근들에 관한 $L$과 $L'$의 단순근 벡터 생성원이면, 모든 $i$에서
   $$
   \varphi(e_i) = e'_i, \qquad \varphi(f_i) = f'_i
   $$
   인 리 대수의 동형사상 $\varphi : L \to L'$이 정확히 하나 있다. 이때 $\varphi(h_{\alpha_i}) = h_{\alpha'_i}$이고 $\varphi(\mathfrak{t}) = \mathfrak{t}'$이다.
2. (근계가 동형이면 리 대수가 동형이다) $\chi : E \to E'$이 $\Phi$에서 $\Phi'$으로의 근계의 동형사상이면, $\varphi(\mathfrak{t}) = \mathfrak{t}'$이고 모든 $\alpha \in \Phi$에서
   $$
   \begin{aligned}
   \varphi(L_\alpha) &= L'_{\chi(\alpha)}, \\
   \varphi(h_\alpha) &= h_{\chi(\alpha)}
   \end{aligned}
   $$
   인 리 대수의 동형사상 $\varphi : L \to L'$이 있다. 특히 $\Phi$와 $\Phi'$이 동형이면 $L$과 $L'$은 리 대수로서 동형이다.
3. (슈발레 대합) (1)의 $L$과 $e_i$, $f_i$에 대하여, 모든 $i$에서 $\omega(e_i) = f_i$이고 $\omega(f_i) = e_i$인 리 대수의 동형사상 $\omega : L \to L$이 정확히 하나 있다. $\omega \circ \omega = i_L$이고, 모든 $h \in \mathfrak{t}$에서 $\omega(h) = -h$이며, 모든 $\alpha \in \Phi$에서 $\omega(L_\alpha) = L_{-\alpha}$이다. $\omega$를 이 생성원에 관한 $L$의 **슈발레 대합**(Chevalley involution)이라 한다.
:::

:::english
The set of roots and the root spaces $L_\alpha$, the elements $h_\alpha$, the root system of a Lie algebra and the real vector space $E = \operatorname{span}_{\mathbb{R}} \Phi$ containing it, isomorphisms of root systems, bases, and Chevalley generators are as defined earlier.

Let $L$ and $L'$ be finite-dimensional semisimple Lie algebras over $\mathbb{C}$, and let $\mathfrak{t}$ and $\mathfrak{t}'$ be maximal toral subalgebras of $L$ and $L'$. The case $\{0_L\}$ is allowed. Let $\Phi$ and $\Phi'$ be the root systems of $L$ with respect to $\mathfrak{t}$ and of $L'$ with respect to $\mathfrak{t}'$, lying in $E$ and $E'$. The following hold.

1. (Isomorphism theorem) Suppose that a base $\{\alpha_1, \dots, \alpha_\ell\}$ of $\Phi$ and a base $\{\alpha'_1, \dots, \alpha'_\ell\}$ of $\Phi'$ have the same number of elements, each listed without repetition, and that $\alpha_j(h_{\alpha_i}) = \alpha'_j(h_{\alpha'_i})$ for all $i$, $j$. For $\ell \ge 1$ this says that the two Cartan matrices are equal. If $e_i$, $f_i$ and $e'_i$, $f'_i$ are Chevalley generators of $L$ and $L'$ for these simple roots, there is exactly one isomorphism of Lie algebras $\varphi : L \to L'$ with $\varphi(e_i) = e'_i$ and $\varphi(f_i) = f'_i$ for all $i$. Moreover $\varphi(h_{\alpha_i}) = h_{\alpha'_i}$ and $\varphi(\mathfrak{t}) = \mathfrak{t}'$.
2. (Isomorphic root systems give isomorphic Lie algebras) If $\chi : E \to E'$ is an isomorphism of root systems from $\Phi$ to $\Phi'$, there is an isomorphism of Lie algebras $\varphi : L \to L'$ with $\varphi(\mathfrak{t}) = \mathfrak{t}'$ and $\varphi(L_\alpha) = L'_{\chi(\alpha)}$, $\varphi(h_\alpha) = h_{\chi(\alpha)}$ for all $\alpha \in \Phi$. In particular, if $\Phi$ and $\Phi'$ are isomorphic, then $L$ and $L'$ are isomorphic as Lie algebras.
3. (Chevalley involution) For $L$ and $e_i$, $f_i$ as in (1), there is exactly one isomorphism of Lie algebras $\omega : L \to L$ with $\omega(e_i) = f_i$ and $\omega(f_i) = e_i$ for all $i$. We have $\omega \circ \omega = i_L$, $\omega(h) = -h$ for all $h \in \mathfrak{t}$, and $\omega(L_\alpha) = L_{-\alpha}$ for all $\alpha \in \Phi$. The map $\omega$ is called the **Chevalley involution** of $L$ for these generators.
:::

## 직관

반단순 리 대수에서 카르탕 행렬까지 내려오는 길은 자료를 계속 버리는 길이었습니다. 근 공간을 잊고 근만 남겼고, 근도 잊고 단순근 사이의 정수만 남겼습니다. 이 정리는 그렇게 버려도 잃은 것이 없다고 말합니다. 정수 표가 같으면 리 대수가 같습니다.

증명에서 할 일은 $e_i$를 $e'_i$로, $f_i$를 $f'_i$로 보내는 약속이 전체로 모순 없이 퍼지는지 보는 것입니다. $L$의 원소 하나를 괄호로 적는 방법은 여러 가지이므로, 다른 방법으로 적었을 때 같은 값이 나오는지가 문제입니다. 방법을 하나하나 비교하는 대신 그래프를 봅니다. 짝 $(e_i, e'_i)$와 $(f_i, f'_i)$가 직합 $L \oplus L'$ 안에서 생성하는 부분 리 대수를 $D$라 합시다. 원하는 사상이 있다면 $D$가 바로 그 그래프입니다.

$D$가 그래프가 아니라면 너무 커서 $L \oplus L'$ 전체가 될 수밖에 없습니다. 단순 리 대수에는 어중간한 아이디얼이 없기 때문입니다. 그래서 $D$가 전체가 아니라는 것만 보이면 됩니다. 가장 높은 근 벡터의 짝 $(x, x')$에서 출발해 $f$ 쪽 짝으로만 내려가며 얻는 벡터를 모두 모읍니다. 이 모임은 $D$의 작용으로 닫혀 있는데, 맨 위층에는 $(x, x')$의 배수만 있습니다. $(x, 0)$은 들어오지 못합니다. $D$가 전체였다면 이런 모임은 아이디얼이어야 하고, 두 성분이 엮인 채로는 아이디얼이 될 수 없습니다.

## 증명

:::idea
단순인 경우 직합 $L \oplus L'$에서 $(e_i, e'_i)$, $(f_i, f'_i)$가 생성하는 부분 리 대수 $D$를 본다. 가장 높은 근 벡터의 짝에서 $(f_i, f'_i)$로 내려와 만든 부분공간 $M$은 $D$의 작용으로 닫혀 있고 전체가 아니다. $D$가 전체라면 $M$은 $L \oplus L'$의 아이디얼이어야 하는데 그런 아이디얼은 없다. 따라서 $D$는 전체가 아니고, 두 성분으로의 사영은 $D$에서 전단사이다. 반단순인 경우는 딘킨 도형의 연결 성분을 따라 단순 아이디얼을 짝짓는다.
:::

:::hint
$\bar{e}_i = (e_i, e'_i)$와 $\bar{f}_j$로 만든 낱말에 $\operatorname{ad}(\bar{e}_i)$를 씌운 것은, 야코비 항등식으로 $\bar{e}_i$를 오른쪽으로 옮겨 계산한다. 맨 오른쪽에서는 가장 높은 근에 단순근을 더하게 된다.
:::

:::hint
사영 $D \to L$의 핵은 $\{(0, y) : y \in J\}$ 꼴이고, $D \to L'$이 전사이므로 $J$는 $L'$의 아이디얼이다.
:::

:::proof
"생성원의 (n)"은 [[simple-root-vector-generators|단순근 벡터로 된 생성원]], "분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "근계의 (n)"은 [[root-system-of-a-semisimple-lie-algebra|반단순 리 대수의 근계]], "성분의 (n)"은 [[simplicity-and-irreducible-root-systems|근 벡터로 근계 읽기와 단순성의 판정]], "생성의 (n)"은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], "직합의 (n)"은 [[direct-sum-of-lie-algebras|리 대수의 직합]], "아이디얼의 (n)"은 [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]], "카르탕의 (n)"은 [[cartan-matrix-of-a-root-system|카르탕 행렬과 딘킨 도형]]의 (n)이다. $h_i = h_{\alpha_i}$, $h'_i = h_{\alpha'_i}$, $c_{ij} = \alpha_j(h_i) = \alpha'_j(h'_i)$로 쓴다. 근계의 (5)의 (iii)에 의해 $\ell \ge 1$이면 $c_{ij}$는 두 카르탕 행렬의 공통 성분이다.

**1의 증명.** *유일성.* 생성원의 (3)에 의해 그런 $\varphi$는 많아야 하나이다.

*$\ell = 0$인 경우.* $\mathfrak{t} = \{0_L\}$, $\mathfrak{t}' = \{0_{L'}\}$이므로 [[toral-subalgebra|토랄 부분대수와 극대 토랄 부분대수]]의 (6)에 의해 $L = \{0_L\}$, $L' = \{0_{L'}\}$이고, 하나뿐인 사상이 동형사상이다.

*$L$과 $L'$이 모두 단순인 경우의 존재.* $\Phi$는 기약이다(성분의 (4)). [[cartan-matrix-determines-the-root-system|카르탕 행렬은 근계를 정한다]]의 (1)에 의해 모든 $i$에서 $\chi(\alpha_i) = \alpha'_i$인 근계의 동형사상 $\chi : E \to E'$이 있다. $\theta$를 $\{\alpha_1, \dots, \alpha_\ell\}$에 관한 $\Phi$의 가장 높은 근이라 하면, [[irreducible-root-system|기약 근계와 가장 높은 근]]의 (6)에 의해 $\theta' = \chi(\theta)$는 $\{\alpha'_1, \dots, \alpha'_\ell\}$에 관한 $\Phi'$의 가장 높은 근이다. $\theta = m_1\alpha_1 + \cdots + m_\ell\alpha_\ell$이면 $\theta' = m_1\alpha'_1 + \cdots + m_\ell\alpha'_\ell$이므로 모든 $i$에서 $\theta(h_i) = \theta'(h'_i)$이다.

$0_L$이 아닌 $x \in L_\theta$와 $0_{L'}$이 아닌 $x' \in L'_{\theta'}$을 잡는다. $K = L \oplus L'$을 [[direct-sum-of-lie-algebras|리 대수의 직합]]이라 하고
$$
\begin{aligned}
&\bar{e}_i = (e_i, e'_i), \quad \bar{f}_i = (f_i, f'_i), \\
&\bar{h}_i = (h_i, h'_i), \quad \bar{x} = (x, x')
\end{aligned}
$$
으로 둔다. $\bar{e}_i, \bar{f}_i$($1 \le i \le \ell$)가 생성하는 $K$의 부분 리 대수를 $D$라 하자. $[\bar{e}_i, \bar{f}_i] = \bar{h}_i$이고, 생성원의 (1)에 의해 $i \ne j$이면 $[\bar{e}_i, \bar{f}_j] = 0$이다.

$m \ge 0$과 번호의 열 $j_1, \dots, j_m$에 대하여
$$
w = [\bar{f}_{j_1}, [\bar{f}_{j_2}, \dots, [\bar{f}_{j_m}, \bar{x}] \dots ]]
$$
꼴의 원소를 길이 $m$인 낱말이라 하자. $m = 0$이면 $w = \bar{x}$이다. 모든 낱말의 유한 일차결합 전체를 $M$이라 하면 $M$은 $K$의 부분공간이다. $\sigma = \alpha_{j_1} + \cdots + \alpha_{j_m}$, $\sigma' = \alpha'_{j_1} + \cdots + \alpha'_{j_m}$이라 하면 분해의 (2)에 의해
$$
w \in L_{\theta - \sigma} \times L'_{\theta' - \sigma'} \qquad (\text{가})
$$
이다. 여기서 $L_\lambda$는 근이 아닌 $\lambda \in \mathfrak{t}^\vee$에도 쓴다.

*(나) $M$은 $D$의 작용으로 닫혀 있다.* 곧 모든 $d \in D$, $z \in M$에서 $[d, z] \in M$이다. 생성의 (5)의 (iv)에 의해 $d$가 $\bar{f}_i$이거나 $\bar{e}_i$이고 $z$가 낱말 $w$일 때 보이면 된다. $[\bar{f}_i, w]$는 낱말이다. (가)에 의해 $[\bar{h}_i, w]$의 첫째 성분과 둘째 성분은 $w$의 첫째 성분과 둘째 성분에 각각
$$
\theta(h_i) - \sum_{k=1}^{m} c_{ij_k}, \qquad \theta'(h'_i) - \sum_{k=1}^{m} c_{ij_k}
$$
를 곱한 것이고 두 수는 같으므로 $[\bar{h}_i, w]$는 $w$의 스칼라배이다. $[\bar{e}_i, w] \in M$인 것은 $m$에 대한 귀납으로 보인다. $m = 0$이면 $[e_i, x] \in L_{\theta + \alpha_i}$이다. $\theta$는 가장 높은 근이므로 $\theta + \alpha_i \notin \Phi$이고, $\theta \in \Phi^+$이므로 $\theta + \alpha_i \ne 0$이다. 따라서 $[e_i, x] = 0_L$이고, 같은 까닭으로 $[e'_i, x'] = 0_{L'}$이어서 $[\bar{e}_i, \bar{x}] = 0$이다. $m \ge 1$이고 $w = [\bar{f}_j, w_1]$이면, [[lie-algebra|리 대수]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
[\bar{e}_i, w] &= [[\bar{e}_i, \bar{f}_j], w_1] \\
&\quad + [\bar{f}_j, [\bar{e}_i, w_1]]
\end{aligned}
$$
이다. 첫째 항은 $i \ne j$이면 $0$이고 $i = j$이면 $[\bar{h}_i, w_1]$, 곧 $w_1$의 스칼라배이다. 둘째 항은 귀납 가정에 의해 $[\bar{e}_i, w_1] \in M$이므로 $M$에 든다.

*(다) $M \ne K$이다.* 분해의 (1)에 의해 $K$는 $L_\theta \times L'_{\theta'}$과, $L$과 $L'$의 나머지 근 공간과 $\mathfrak{t}$, $\mathfrak{t}'$으로 된 부분공간의 내부 직합이다. 이 분해에서 $L_\theta \times L'_{\theta'}$으로의 성분을 취하는 선형사상을 $\pi$라 하자. $m \ge 1$이면 단순근은 일차독립이므로 $\sigma \ne 0$, $\sigma' \ne 0$이고, (가)에 의해 길이 $m$인 낱말의 $\pi$의 값은 $0$이다. 그러므로 $\pi(M) = \operatorname{span}_{\mathbb{C}}(\bar{x})$는 $1$차원이다. $\pi(K) = L_\theta \times L'_{\theta'}$은 $2$차원이므로 $M \ne K$이다.

*(라) $D \ne K$이다.* $D = K$라 하면 (나)에 의해 $M$은 $K$의 아이디얼이다. 직합의 (2)의 (i), (ii)에 의해 $K$는 $L \times \{0_{L'}\}$과 $\{0_L\} \times L'$의 직합이고, 둘은 각각 $L$, $L'$과 동형이므로 단순 아이디얼이다. $K$는 반단순이고(아이디얼의 (5)), 아이디얼의 (3)의 (ii)에 의해 $K$의 아이디얼은 $\{0_K\}$, 두 단순 아이디얼, $K$뿐이다. $\bar{x} \in M$이고 $x \ne 0_L$, $x' \ne 0_{L'}$이므로 $M$은 앞의 세 아이디얼이 아니다. 따라서 $M = K$인데 이것은 (다)와 어긋난다.

*(마) 두 사영은 $D$에서 전단사이다.* $\operatorname{pr} : D \to L$, $\operatorname{pr}' : D \to L'$을 성분을 취하는 사상이라 하자. 둘은 리 대수 준동형이고(직합의 (2)의 (i)), 그 상은 부분 리 대수이다. $\operatorname{Ran} \operatorname{pr}$은 모든 $e_i$, $f_i$를, $\operatorname{Ran} \operatorname{pr}'$은 모든 $e'_i$, $f'_i$를 원소로 가지므로 생성원의 (3)에 의해 둘은 전사이다. $J = \{y \in L' : (0_L, y) \in D\}$라 하자. $y \in J$이고 $z \in L'$이면 $(u, z) \in D$인 $u \in L$이 있고
$$
[(u, z), (0_L, y)] = (0_L, [z, y]) \in D
$$
이므로 $[z, y] \in J$이다. 곧 $J$는 $L'$의 아이디얼이고, $L'$은 단순이므로 $J = \{0_{L'}\}$이거나 $J = L'$이다. $J = L'$이면 $\{0_L\} \times L' \subseteq D$이고 $\operatorname{pr}$이 전사이므로 $D = K$가 되어 (라)와 어긋난다. 따라서 $J = \{0_{L'}\}$이고 $\operatorname{pr}$은 단사이다. $L$과 $L'$의 역할을 바꾸면 $\operatorname{pr}'$도 단사이다.

$\varphi = \operatorname{pr}' \circ \operatorname{pr}^{-1}$은 리 대수의 동형사상이고 $\varphi(e_i) = e'_i$, $\varphi(f_i) = f'_i$이다.

*일반적인 경우의 존재.* $\ell \ge 1$이라 하자. $\Phi$의 딘킨 도형의 그래프의 연결 성분을 $S_1, \dots, S_r$이라 하자. 카르탕 행렬이 같으므로 이들은 $\Phi'$의 딘킨 도형의 연결 성분이기도 하다. 카르탕의 (6)에 의해 $\Phi_k = \Phi \cap \operatorname{span}\{\alpha_i : i \in S_k\}$($1 \le k \le r$)는 $\Phi$의 서로 다른 기약 성분 전체이다. 성분의 (4)에 의해 $L$의 단순 아이디얼을 $I_1, \dots, I_r$로 늘어놓아
$$
\Phi_k = \{\alpha \in \Phi : L_\alpha \subseteq I_k\}
$$
가 되게 할 수 있다. $i \in S_k$이면 $\alpha_i, -\alpha_i \in \Phi_k$이므로 $e_i, f_i \in I_k$이고 $h_i = [e_i, f_i] \in I_k$이다. 성분의 (3)의 (i)과 (iii)에 의해 $\mathfrak{t}_k = \mathfrak{t} \cap I_k$는 $I_k$의 극대 토랄 부분대수이고, $\mathfrak{t}_k$로의 제한은 $\Phi_k$에서 $\mathfrak{t}_k$에 관한 $I_k$의 근계로의 동형사상이다. 카르탕의 (5)에 의해 $\{\alpha_i : i \in S_k\}$는 $\Phi_k$의 밑이므로, $\beta_i = \alpha_i|_{\mathfrak{t}_k}$($i \in S_k$)는 $I_k$의 근계의 밑을 이룬다. $e_i$와 $f_i$는 $I_k$에서 $\beta_i$와 $-\beta_i$의 근 공간에 들고 $\beta_i([e_i, f_i]) = \alpha_i(h_i) = 2$이다. [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (iii)을 $I_k$에 쓰면 $h_i = h_{\beta_i}$이다. 그러므로 $e_i, f_i$($i \in S_k$)는 $\beta_i$들에 관한 $I_k$의 단순근 벡터 생성원이고, $\beta_j(h_{\beta_i}) = c_{ij}$이다.

$L'$에서도 같은 방법으로 $I'_k$와 $\beta'_i$를 얻는다. $I_k$와 $I'_k$는 단순이고 $\beta_j(h_{\beta_i}) = \beta'_j(h_{\beta'_i})$이므로, 앞의 경우에 의해 $i \in S_k$에서 $\varphi_k(e_i) = e'_i$, $\varphi_k(f_i) = f'_i$인 동형사상 $\varphi_k : I_k \to I'_k$가 있다. 아이디얼의 (2)와 (3)의 (i)에 의해 $L$은 $I_1, \dots, I_r$의, $L'$은 $I'_1, \dots, I'_r$의 직합이다. $x_k \in I_k$일 때 $x_1 + \cdots + x_r$을 $\varphi_1(x_1) + \cdots + \varphi_r(x_r)$로 보내는 사상 $\varphi : L \to L'$은 벡터공간의 동형사상이고, 직합의 (4)의 (ii)에 의해 괄호는 성분마다 계산되므로 리 대수의 동형사상이다. $\varphi(e_i) = e'_i$, $\varphi(f_i) = f'_i$이다.

*마지막 문장.* $\varphi(h_i) = [\varphi(e_i), \varphi(f_i)] = h'_i$이다. $h_1, \dots, h_\ell$과 $h'_1, \dots, h'_\ell$은 $\mathfrak{t}$와 $\mathfrak{t}'$의 기저이므로(생성원의 (1)) $\varphi(\mathfrak{t}) = \mathfrak{t}'$이다.

**2의 증명.** $\Phi = \emptyset$이면 $\Phi' = \emptyset$이고 분해의 (4)에 의해 $L = \{0_L\}$, $L' = \{0_{L'}\}$이다. $\Phi \ne \emptyset$이라 하고 $\Phi$의 번호 붙인 밑 $\alpha_1, \dots, \alpha_\ell$을 잡자. 카르탕의 (4)에 의해 $\alpha'_i = \chi(\alpha_i)$로 두면 $\alpha'_1, \dots, \alpha'_\ell$은 $\Phi'$의 번호 붙인 밑이고 카르탕 행렬이 같다. 두 밑에 관한 단순근 벡터 생성원을 하나씩 잡아 (1)의 $\varphi$를 얻는다. $\varphi(\mathfrak{t}) = \mathfrak{t}'$이다. $\lambda \in E$에 대하여 $\lambda' \in E'$을 $\lambda'(\varphi(h)) = \lambda(h)$로 정하면
$$
\begin{aligned}
(\alpha_i)'(h'_j) &= \alpha_i(h_j) = c_{ji} \\
&= \alpha'_i(h'_j)
\end{aligned}
$$
이고 $h'_1, \dots, h'_\ell$은 $\mathfrak{t}'$의 기저이므로 $(\alpha_i)' = \alpha'_i = \chi(\alpha_i)$이다. $\lambda$를 $\lambda'$으로 보내는 사상과 $\chi$는 $E$의 기저에서 같은 값을 갖는 실선형사상이므로 같다. 분해의 (7)에 의해 $\varphi(L_\alpha) = L'_{\chi(\alpha)}$이고, 근계의 (6)에 의해 $\varphi(h_\alpha) = h_{\chi(\alpha)}$이다.

**3의 증명.** [[base-of-a-root-system|근계의 밑]]의 (4)의 (v)에 의해 $\{-\alpha_1, \dots, -\alpha_\ell\}$도 $\Phi$의 밑이다. [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]]의 (2)의 (ii)에 의해 $h_{-\alpha_i} = -h_i$이고, $f_i \in L_{-\alpha_i}$, $e_i \in L_{\alpha_i}$, $[f_i, e_i] = -h_i$이므로 $f_1, \dots, f_\ell, e_1, \dots, e_\ell$은 $-\alpha_1, \dots, -\alpha_\ell$에 관한 단순근 벡터 생성원이다. $(-\alpha_j)(-h_i) = \alpha_j(h_i)$이므로 (1)을 $L' = L$, $\mathfrak{t}' = \mathfrak{t}$, $\alpha'_i = -\alpha_i$에 쓰면 $\omega$가 정확히 하나 있고 $\omega(h_i) = -h_i$이다. $h_i$들은 $\mathfrak{t}$의 기저이므로 모든 $h \in \mathfrak{t}$에서 $\omega(h) = -h$이다. $\omega \circ \omega$는 모든 $e_i$, $f_i$를 자신으로 보내므로 생성원의 (3)에 의해 $i_L$이다. $x \in L_\alpha$, $h \in \mathfrak{t}$이면 $[h, \omega(x)] = \omega([-h, x]) = -\alpha(h)\omega(x)$이므로 $\omega(L_\alpha) \subseteq L_{-\alpha}$이고, 두 공간은 $1$차원이며 $\omega$는 단사이므로 같다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_n(\mathbb{C})$의 슈발레 대합]
$n \ge 2$이고 $L = \mathfrak{sl}_n(\mathbb{C})$, $e_i = E_{i,i+1}$, $f_i = E_{i+1,i}$라 합시다. $\omega(A)$를 구해 봅시다. $A$를 $-A^T$로 보내는 사상은 $[-A^T, -B^T] = -[A, B]^T$이므로 리 대수의 동형사상이고, $e_i$를 $-f_i$로 보냅니다. 부호를 고치려고 $S = \operatorname{diag}(1, -1, 1, \dots)$를 곱합니다. $\omega(A) = -SA^TS$로 두면 $\omega(E_{i,i+1}) = E_{i+1,i}$이고 $\omega(E_{i+1,i}) = E_{i,i+1}$입니다. 유일성에 의해 이것이 (3)의 $\omega$입니다. 대각행렬 $h$에서는 $\omega(h) = -h$입니다.
:::

:::example[단순근의 자리를 바꾸는 동형사상]
$\mathfrak{sl}_3(\mathbb{C})$의 카르탕 행렬에서 $c_{12} = c_{21} = -1$이므로 두 단순근의 번호를 바꾸어도 행렬은 같습니다. (1)에 의해 $e_1$과 $e_2$를, $f_1$과 $f_2$를 서로 바꾸는 $\mathfrak{sl}_3(\mathbb{C})$의 자기동형이 하나 있습니다. 식으로는 $A$를 $-QA^TQ$로 보내는 사상이고, $Q$는
$$
Q = \begin{pmatrix} 0 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{pmatrix}
$$
입니다. $-QE_{2,1}Q = E_{2,3}$이므로 $E_{1,2}$는 $E_{2,3}$으로 갑니다.
:::

:::counterexample[$\mathrm{B}_2$형에서는 단순근의 자리를 바꿀 수 없다]
$\mathfrak{so}_5(\mathbb{C})$에서 $\alpha_1$이 긴 근, $\alpha_2$가 짧은 근이면 $c_{12} = -1$이고 $c_{21} = -2$입니다. $e_1$을 $e_2$로, $e_2$를 $e_1$로 보내고 $f_1$, $f_2$도 그렇게 바꾸는 자기동형이 있다면, $h_1$은 $h_2$로 가므로 $[h_1, e_2] = -e_2$가 $[h_2, e_1] = -e_1$로 옮겨져야 합니다. 그런데 $[h_2, e_1] = -2e_1$입니다. (1)에서 번호를 맞춘 행렬이 같다고 가정한 까닭입니다.
:::

:::counterexample[생성원을 아무 원소로나 보낼 수는 없다]
$\mathfrak{sl}_2(\mathbb{C})$에서 $e_1$을 $2e_1$로, $f_1$을 $f_1$로 보내는 리 대수 준동형 $\varphi$가 있다고 합시다. $\varphi(h_1) = [2e_1, f_1] = 2h_1$이므로 $\varphi([h_1, e_1]) = [2h_1, 2e_1] = 8e_1$입니다. 그러나 $\varphi(2e_1) = 4e_1$이므로 그런 $\varphi$는 없습니다. $2e_1$과 $f_1$은 단순근 벡터 생성원이 아닙니다.
:::

## 확인 질문

:::check[증명의 (라)에서 가장 높은 근 벡터의 두 성분이 모두 $0$이 아니라는 것은 왜 필요한가?]
$x' = 0_{L'}$이면 $M$은 $L \times \{0_{L'}\}$ 안에 있습니다. $L \times \{0_{L'}\}$은 $K$의 아이디얼이므로, $M$이 이것과 같다고 하면 $D = K$라는 가정에서 모순이 나오지 않습니다. 두 성분이 모두 $0$이 아니어야 $M$이 $K$ 말고는 어느 아이디얼도 될 수 없습니다.
:::

:::check[$L$이 단순이고 (1)의 조건을 만족하는 $L'$이 있으면 $\varphi$를 몇 가지로 고를 수 있는가?]
생성원 $e_i$, $f_i$, $e'_i$, $f'_i$를 모두 정하면 하나뿐입니다. $e'_i$를 $c_ie'_i$로, $f'_i$를 $c_i^{-1}f'_i$로 바꾸면 다른 동형사상을 얻습니다. $L \ne \{0_L\}$이므로 $\mathfrak{t}$를 $\mathfrak{t}'$으로 보내는 동형사상은 무한히 많습니다.
:::
