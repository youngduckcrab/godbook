---
title: 티츠 형식의 값이 1인 벡터와 양근
title_en: Positive Roots as Vectors with Tits Form One
aliases: [딘킨 퀴버의 근, 딘킨 퀴버의 양근, 티츠 형식의 근, 양근의 개수, roots of a Dynkin quiver, positive roots of a quiver, roots of the Tits form]
kind: theorem
field: ring-theory
msc: ["16G20", "17B22"]
level: undergrad
summary: 딘킨 퀴버에서 티츠 형식의 값이 1인 정수 벡터는 좌표가 모두 0 이상이거나 모두 0 이하이고, 같은 형의 근계의 근과 하나씩 짝을 이룬다. 좌표가 0 이상인 것은 반사를 거듭해 단위벡터까지 내릴 수 있고, 단위벡터가 아닌 한 반사해도 음수 좌표가 생기지 않는다. 그 개수를 형마다 센다.
requires: [representation-of-a-quiver, tits-form-of-a-quiver, reflections-on-dimension-vectors, tits-form-of-dynkin-quivers, root-system, base-of-a-root-system, classical-root-systems, exceptional-root-systems, well-ordering-principle]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "4.3 Roots, Proposition 4.3.1 과 Lemma 4.3.2, p.15; Remark 5.1.3, p.17"
    checked: original
    note: "출처는 티츠 형식의 값이 1 이하인 0 아닌 정수 벡터를 근이라 부르며 유클리드 도형도 함께 다룬다. 딘킨 도형에서는 값이 양수이므로 값이 1 인 벡터라는 이 항목의 뜻과 같다. (2)의 증명은 Proposition 4.3.1 처럼 양의 부분과 음의 부분으로 나눈다. Lemma 4.3.2 는 단위벡터가 아닌 양근의 반사가 양근이라는 것이다. Remark 5.1.3 은 딘킨 도형의 근이 단위벡터를 반사로 옮긴 것이라고 적는다. 이 항목은 리 대수의 근계의 근과 짝짓는 (1)을 더해 개수를 얻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 5.13, p.87; Lemma 5.16, p.87–88; Example 5.19, p.88–89; Example 5.38, p.96; Problem 5.40 (d), p.97"
    checked: original
    note: "Lemma 5.16 은 좌표의 부호가 섞이지 않는다는 (2)와 같은 내용이며, 부호가 다른 두 꼭짓점 사이의 변에서 그래프를 둘로 끊어 증명한다. Example 5.19 는 A 계열의 양근을 적고 D 와 E 계열의 양근의 개수를 사실로 적는다. (5)의 수와 같다. Problem 5.40 (d)는 E_6, E_7, E_8 의 근이 72, 126, 240 개임을 세는 문제이고, 이 수는 (5)의 수의 두 배이다. 예시 '좌표에 2가 나오는 양근'의 벡터는 Example 5.38 에서 반사 함자로 만드는 표현의 차원벡터이다."
  - ref: thomas-coxeter-groups-and-quivers
    loc: "1.2 The Weyl group associated to Q, 실근의 정의와 Example 1.2, p.3"
    checked: original
    note: "출처는 단위벡터를 단순 반사들의 곱으로 옮긴 벡터를 실근이라 한다. (4)의 (ii)는 딘킨 퀴버의 양근이 모두 이런 벡터라는 것이다. Example 1.2 는 A_n 의 양의 실근이 e_i + e_{i+1} + … + e_j 라는 것이고, 예시 '한 줄 퀴버의 양근'과 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$는 [[tits-form-of-dynkin-quivers|딘킨 퀴버와 티츠 형식의 양의 정부호성]]의 뜻으로 $\mathrm{X}_\ell$형 딘킨 퀴버이고 $\nu$는 그 번호이다. 근계 $\Phi = \Phi(\mathrm{X}_\ell)$, 번호 붙인 밑 $\alpha_1, \dots, \alpha_\ell$, 함수 $\varphi : \mathbb{Z}^{Q_0} \to E$는 그 항목의 것이고, 양근의 집합 $\Phi^+$는 이 밑에 관한 것으로 [[base-of-a-root-system|근계의 밑]]의 것이다. $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$는 [[representation-of-a-quiver|퀴버의 표현과 사상]], $q_Q$와 $(x, y)_Q$는 [[tits-form-of-a-quiver|오일러 형식과 티츠 형식]], 꼭짓점의 반사 $s_i$는 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 것이다. $x \le 0$은 $-x \ge 0$이라는 뜻이다.

**딘킨 퀴버의 근.** $q_Q(x) = 1$인 $x \in \mathbb{Z}^{Q_0}$을 $Q$의 **근**이라 하고, $x \ge 0$인 근을 $Q$의 **양근**이라 한다.

다음이 성립한다. $x \in \mathbb{Z}^{Q_0}$이고 $i \in Q_0$이다.

1. (근계의 근과의 짝) $\varphi$는 $Q$의 근 전체의 집합에서 $\Phi$로의 전단사를 주고, $Q$의 양근 전체의 집합에서 $\Phi^+$로의 전단사를 준다.
2. (부호) $x$가 $Q$의 근이면 $x \ge 0$과 $x \le 0$ 가운데 정확히 하나가 성립한다. 모든 $e_i$는 $Q$의 양근이다.
3. (반사) $x$가 $Q$의 근이면 $s_i(x)$도 $Q$의 근이다. $x$가 $Q$의 양근이고 $x \ne e_i$이면 $s_i(x)$도 $Q$의 양근이다. $x = e_i$이면 $s_i(x) = -e_i$이다.
4. (단위벡터까지 내리기) $x$가 $Q$의 양근이라 하자.
   - (i) $x_i > 0$이고 $(x, e_i)_Q > 0$인 $i \in Q_0$이 있다. $x$가 어느 $e_j$와도 다르면, 이런 $i$에서 $s_i(x)$는 $Q$의 양근이고 $\sum_{j \in Q_0} s_i(x)_j < \sum_{j \in Q_0} x_j$이다.
   - (ii) $k \ge 0$과 꼭짓점의 열 $i_1, \dots, i_k$, 꼭짓점 $j$가 있어 $x = s_{i_1}(s_{i_2}(\cdots s_{i_k}(e_j) \cdots))$이다.
5. (개수) $Q$의 양근은 유한 개이고, 그 개수는 형에 따라 다음과 같다. $Q$의 근의 개수는 그 두 배이다.
   - $\mathrm{A}_\ell$: $\tfrac{1}{2}\ell(\ell + 1)$
   - $\mathrm{D}_\ell$: $\ell(\ell - 1)$
   - $\mathrm{E}_6$: $36$, $\mathrm{E}_7$: $63$, $\mathrm{E}_8$: $120$
:::

:::english
Let $Q$ be a Dynkin quiver of type $\mathrm{X}_\ell$ with numbering $\nu$, in the sense of the entry on Dynkin quivers. The root system $\Phi = \Phi(\mathrm{X}_\ell)$, the numbered base $\alpha_1, \dots, \alpha_\ell$ and the function $\varphi : \mathbb{Z}^{Q_0} \to E$ are those of that entry, and $\Phi^+$ is the set of positive roots with respect to this base. The notation $\mathbb{Z}^{Q_0}$, $x \ge 0$, $e_i$, $q_Q$, $(x, y)_Q$ and $s_i$ is as in the corresponding entries. We write $x \le 0$ for $-x \ge 0$.

**Roots of a Dynkin quiver.** An element $x \in \mathbb{Z}^{Q_0}$ with $q_Q(x) = 1$ is a **root** of $Q$, and a root with $x \ge 0$ is a **positive root** of $Q$.

Let $x \in \mathbb{Z}^{Q_0}$ and $i \in Q_0$.

1. (Matching with the root system) $\varphi$ gives a bijection from the set of roots of $Q$ to $\Phi$, and a bijection from the set of positive roots of $Q$ to $\Phi^+$.
2. (Signs) If $x$ is a root of $Q$, exactly one of $x \ge 0$ and $x \le 0$ holds. Every $e_i$ is a positive root of $Q$.
3. (Reflections) If $x$ is a root of $Q$, so is $s_i(x)$. If $x$ is a positive root of $Q$ and $x \ne e_i$, then $s_i(x)$ is a positive root of $Q$. If $x = e_i$, then $s_i(x) = -e_i$.
4. (Descending to unit vectors) Let $x$ be a positive root of $Q$.
   - (i) There is $i \in Q_0$ with $x_i > 0$ and $(x, e_i)_Q > 0$. If $x$ differs from every $e_j$, then for such $i$ the vector $s_i(x)$ is a positive root of $Q$ and $\sum_{j \in Q_0} s_i(x)_j < \sum_{j \in Q_0} x_j$.
   - (ii) There are $k \ge 0$, vertices $i_1, \dots, i_k$ and a vertex $j$ with $x = s_{i_1}(s_{i_2}(\cdots s_{i_k}(e_j) \cdots))$.
5. (Numbers) $Q$ has finitely many positive roots; their number depends on the type as follows, and the number of roots of $Q$ is twice as large.
   - $\mathrm{A}_\ell$: $\tfrac{1}{2}\ell(\ell + 1)$
   - $\mathrm{D}_\ell$: $\ell(\ell - 1)$
   - $\mathrm{E}_6$: $36$, $\mathrm{E}_7$: $63$, $\mathrm{E}_8$: $120$
:::

## 직관

티츠 형식은 벡터의 길이의 제곱의 절반이므로, 값이 $1$인 정수 벡터는 단순근의 정수 결합 가운데 길이의 제곱이 $2$인 것입니다. 근은 모두 그런 벡터입니다. 그런데 거꾸로 길이가 맞는 정수 결합이 모두 근이라는 것은 저절로 나오는 말이 아닙니다. (1)은 그렇다고 말합니다.

증명의 열쇠는 내려가기입니다. 양근 $x$에는 좌표가 양수이고 $(x, e_i)_Q$도 양수인 꼭짓점이 늘 있습니다. 그 자리에서 반사하면 좌표가 줄어듭니다. 좌표의 합은 양의 정수이므로 이 일은 언젠가 멈추고, 멈추는 곳은 단위벡터입니다. 온 길을 거꾸로 가면 단순근에서 반사로 $x$를 만든 셈이므로 $x$는 근계의 근입니다.

(3)은 단위벡터가 아닌 양근은 어디서 반사해도 음수가 되지 않는다는 말입니다. 양근이 반사로 양의 세계를 벗어나는 길은 $e_i$에서 $-e_i$로 가는 것뿐입니다. 차원벡터를 반사로 옮길 때 언제 멈추어야 하는지를 이 문장이 알려 줍니다.

## 증명

:::idea
받침이 겹치지 않는 두 음이 아닌 벡터 $u$, $v$에서 $q_Q(u - v) \ge q_Q(u) + q_Q(v)$라는 부등식 하나로 (2)와 (3)을 얻는다. 값이 $1$이면 두 조각이 모두 $0$이 아닐 수 없기 때문이다. (4)는 $\sum_{i \in Q_0} x_i(x, e_i)_Q = 2$에서 시작하는 귀납법이고, (1)은 (4)의 (ii)를 $\varphi$로 옮긴 것이다.
:::

:::hint
$x$의 양수 좌표만 남긴 벡터를 $u$, 음수 좌표의 부호를 바꾸어 남긴 벡터를 $v$라 하면 $x = u - v$이다. $q_Q(u - v)$를 풀어 써 보아라.
:::

:::hint
$q_Q(x) = 1$이면 $\sum_{i \in Q_0} x_i\,(x, e_i)_Q = 2$이다. $x \ge 0$일 때 이 합이 양수이려면 어떤 항이 있어야 하는가?
:::

:::proof
$Q$는 딘킨 퀴버이므로 $0$이 아닌 정수 벡터에서 $q_Q$의 값은 $1$ 이상인 정수이다([[tits-form-of-dynkin-quivers|딘킨 퀴버와 티츠 형식의 양의 정부호성]]의 (3)). $Q$에는 고리가 없으므로 모든 꼭짓점의 반사가 정해지고 $q_Q(e_i) = 1$이다. 먼저 다음을 보인다.

(가) $u \ge 0$, $v \ge 0$이고 $u$와 $v$의 받침이 서로소이면 $q_Q(u - v) \ge q_Q(u) + q_Q(v)$이다.

[[tits-form-of-a-quiver|오일러 형식과 티츠 형식]]의 (1)에 의해 $q_Q(u - v) = q_Q(u) + q_Q(v) - (u, v)_Q$이고, 그 항목의 (4)의 (i)에 의해 $(u, v)_Q \le 0$이다.

**(2)의 증명.** $q_Q(x) = 1$이라 하자. $x_i > 0$인 $i$에서 $u_i = x_i$, 나머지에서 $u_i = 0$으로, $x_i < 0$인 $i$에서 $v_i = -x_i$, 나머지에서 $v_i = 0$으로 두면 $x = u - v$이고 $u, v \ge 0$이며 받침은 서로소이다. $u \ne 0$이고 $v \ne 0$이면 (가)에 의해 $1 \ge q_Q(u) + q_Q(v) \ge 2$가 되어 모순이다. $v = 0$이면 $x \ge 0$이고 $u = 0$이면 $x \le 0$이다. $q_Q(0) = 0$이므로 $x \ne 0$이고, 둘이 함께 성립하지는 않는다. $q_Q(e_i) = 1$이고 $e_i \ge 0$이므로 $e_i$는 양근이다.

**(3)의 증명.** [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (ii)에 의해 $q_Q(s_i(x)) = q_Q(x) = 1$이다. $x \ge 0$이고 $y = s_i(x)$가 $y \ge 0$이 아니라 하자. 그 항목의 (1)에 의해 $j \ne i$이면 $y_j = x_j \ge 0$이므로 $y_i < 0$이다. $m = -y_i \ge 1$이라 하고, $i$의 좌표만 $0$으로 바꾼 $y$를 $y'$이라 하면 $y = y' - m e_i$이고 $y' \ge 0$이며 $y'$과 $me_i$의 받침은 서로소이다. (가)에 의해
$$
1 = q_Q(y) \ge q_Q(y') + m^2
$$
이므로 $m = 1$이고 $q_Q(y') = 0$, 곧 $y' = 0$이다. 따라서 $s_i(x) = -e_i$이고, 차원벡터의 반사의 (2)의 (i)에 의해 $x = s_i(-e_i) = e_i$이다. 그러므로 $x \ne e_i$인 양근 $x$에서는 $s_i(x) \ge 0$이다. $s_i(e_i) = -e_i$는 그 항목의 (2)의 (i)이다.

**(4)의 증명.** (i) 오일러 형식과 티츠 형식의 (3)의 (iv)에 의해 $\sum_{i \in Q_0} x_i\,(x, e_i)_Q = 2q_Q(x) = 2$이다. 모든 항이 $0$ 이하이면 합이 $0$ 이하이므로 $x_i\,(x, e_i)_Q > 0$인 $i$가 있고, $x_i \ge 0$이므로 $x_i > 0$, $(x, e_i)_Q > 0$이다. $x$가 어느 $e_j$와도 다르면 (3)에 의해 $s_i(x)$는 양근이고, $s_i(x) = x - (x, e_i)_Q\,e_i$의 좌표의 합은 $x$의 좌표의 합보다 $(x, e_i)_Q > 0$만큼 작다.

(ii) $x \ge 0$이고 $x \ne 0$이므로 좌표의 합 $N$은 $1$ 이상인 정수이다. 거짓인 양근이 있다고 하고 [[well-ordering-principle|정렬 원리]]의 2에 의해 그런 것 가운데 $N$이 가장 작은 $x$를 잡는다. $x = e_j$이면 $k = 0$으로 참이므로 $x$는 어느 $e_j$와도 다르다. (i)의 $i$에서 $s_i(x)$는 좌표의 합이 더 작은 양근이므로 $s_i(x) = s_{i_1}(\cdots s_{i_k}(e_j) \cdots)$로 쓸 수 있다. $x = s_i(s_i(x))$이므로 $x$도 그렇게 쓸 수 있어 모순이다.

**(1)의 증명.** 딘킨 퀴버와 티츠 형식의 양의 정부호성의 (2)의 (i)에 의해 $\varphi$는 단사이다.

$x$가 $Q$의 근이면 $\varphi(x) \in \Phi$임을 보인다. $x$가 양근이면 (4)의 (ii)의 식에 그 항목의 (2)의 (i)과 (iii)을 써서 $\varphi(x)$는 어떤 단순근 $\alpha_m$에 단순근의 반사를 $k$번 쓴 것이다. $\alpha_m \in \Phi$이고 [[root-system|근계]]의 조건 (iii)에 의해 반사는 $\Phi$의 원소를 $\Phi$의 원소로 보내므로 $\varphi(x) \in \Phi$이다. $x$가 양근이 아니면 (2)에 의해 $-x \ge 0$이고 $q_Q(-x) = 1$이므로 $\beta = \varphi(-x) \in \Phi$이고, $\varphi(x) = -\beta = s_\beta(\beta) \in \Phi$이다.

거꾸로 $\beta \in \Phi$라 하자. 밑의 조건 (ii)에 의해 $\beta = k_1\alpha_1 + \cdots + k_\ell\alpha_\ell$인 정수 $k_1, \dots, k_\ell$이 있다. $x_{\nu(m)} = k_m$으로 $x$를 정하면 $\varphi(x) = \beta$이고
$$
q_Q(x) = \tfrac{1}{2}\langle \beta, \beta \rangle = 1
$$
이다. 마지막 등호는 $\Phi(\mathrm{X}_\ell)$의 근이 모두 $\langle \beta, \beta \rangle = 2$라는 것이다. $\Phi(\mathrm{A}_\ell)$과 $\Phi(\mathrm{D}_\ell)$의 원소는 표준기저의 서로 다른 두 벡터에 부호를 붙여 더한 것이고, $\Phi(\mathrm{E}_\ell)$은 $\langle \beta, \beta \rangle = 2$인 벡터만 모은 $\Phi(\mathrm{E}_8)$의 부분집합이다. 따라서 $\varphi$는 $Q$의 근 전체에서 $\Phi$로의 전단사를 준다. $\varphi(x)$의 계수는 $x$의 좌표이고, 양근은 계수가 모두 $0$ 이상인 근이므로 $x \ge 0$인 것은 정확히 $\varphi(x) \in \Phi^+$일 때이다.

**(5)의 증명.** [[base-of-a-root-system|근계의 밑]]의 (4)의 (ii)에 의해 $\Phi$는 서로소인 $\Phi^+$와 $-\Phi^+$의 합집합이므로 $|\Phi| = 2|\Phi^+|$이다. [[classical-root-systems|고전형 근계]]의 (1)에 의해 $|\Phi(\mathrm{A}_\ell)| = \ell(\ell + 1)$, $|\Phi(\mathrm{D}_\ell)| = 2\ell(\ell - 1)$이고, [[exceptional-root-systems|예외형 근계와 분류의 완성]]의 (1)–(3)에 의해 $|\Phi(\mathrm{E}_8)| = 240$, $|\Phi(\mathrm{E}_7)| = 126$, $|\Phi(\mathrm{E}_6)| = 72$이다. 절반을 취하고 (1)을 쓰면 된다.
:::

## 예시와 반례

:::example[한 줄 퀴버의 양근]
바탕 그래프가 $\mathrm{A}_\ell$인 퀴버의 양근은 $1 \le i \le j \le \ell$마다 $i$부터 $j$까지의 꼭짓점에서 $1$이고 나머지에서 $0$인 벡터입니다. 이 벡터에서 꼭짓점은 $j - i + 1$개, 그 사이의 화살표는 $j - i$개이므로 $q_Q$의 값은 $1$입니다. 이런 벡터는 $\frac{1}{2}\ell(\ell + 1)$개이고 (5)의 개수와 같으므로 이것이 전부입니다.
:::

:::example[좌표에 2가 나오는 양근]
$\mathrm{D}_4$의 표의 번호에서는 $2$가 가운데이고 $1$, $3$, $4$가 거기에 붙습니다. 양근은 $12$개입니다. 좌표가 모두 $0$이나 $1$인 양근은 받침이 연결된 것으로, 가운데를 빼면 $3$개, 가운데를 넣으면 나머지 셋에서 고르는 $8$개, 합해서 $11$개입니다. 남은 하나는 $(1, 2, 1, 1)$이고 $q_Q = 1 + 4 + 1 + 1 - 6 = 1$입니다. $(1, 1, 1, 1)$을 가운데에서 반사하면 $3 - 1 = 2$가 되어 이 벡터가 나옵니다.
:::

:::counterexample[딘킨 퀴버가 아니면 부호가 섞일 수 있다]
꼭짓점 $1$에 고리가 둘 있고 화살표 $1 \to 2$가 하나 있는 퀴버는 연결 퀴버이지만 딘킨 퀴버가 아닙니다. 여기서 $q_Q(x) = -x_1^2 + x_2^2 - x_1x_2$이고, $x = (1, -1)$에서 값은 $-1 + 1 + 1 = 1$입니다. 값이 $1$인데 좌표의 부호가 섞여 있습니다. (2)의 증명은 $0$이 아닌 벡터에서 값이 $1$ 이상이라는 것을 쓰므로 여기서는 통하지 않습니다.
:::

## 확인 질문

:::check[양근 x에서 (x, e_i)_Q 의 값은 얼마까지 될 수 있을까요?]
$x \ne e_i$이면 $-1$, $0$, $1$뿐입니다. $x - e_i$와 $x + e_i$는 $0$이 아니므로 티츠 형식의 값이 $1$ 이상인데, 그 값은 $q_Q(x \mp e_i) = 2 \mp (x, e_i)_Q$입니다. 따라서 $(x, e_i)_Q$는 $-1$ 이상 $1$ 이하입니다. $x = e_i$이면 $2$입니다. 그래서 (4)에서 한 번 내려갈 때마다 좌표의 합은 정확히 $1$씩 줄어듭니다.
:::

:::check[화살표의 방향을 바꾸면 양근이 달라질까요?]
달라지지 않습니다. 티츠 형식은 방향에 의존하지 않고, 양근은 티츠 형식만으로 정의했습니다. 바탕 그래프가 같은 딘킨 퀴버들은 양근의 집합이 같습니다.
:::
