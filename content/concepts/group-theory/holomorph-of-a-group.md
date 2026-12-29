---
title: 홀로모프
title_en: Holomorph of a Group
aliases: [군의 홀로모프, holomorph, holomorph of a group]
kind: theorem
field: group-theory
msc: ["20E36", "20E22"]
level: undergrad
summary: 군 G 와 그 자기동형군 전체의 반직곱을 G 의 홀로모프라 한다. 홀로모프는 G 의 집합 위의 치환들로 볼 수 있고, 그때 왼쪽 곱 전체가 이루는 부분군의 정규화 부분군과 같다. 모든 반직곱은 N 의 홀로모프로 가는 준동형을 갖는다. 순환군의 홀로모프는 x 를 ax + b 로 보내는 가역인 함수들의 군이고, 이면체군의 자기동형군도 이 군과 동형이다.
requires: [semidirect-product, automorphism-group-of-a-group, group, group-action, stabilizer-and-fixed-points, orbit-of-an-action, cayley-theorem, symmetric-group, centralizer-and-normalizer, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, group-basic-properties, automorphism-group-of-cyclic-groups, group-of-units-modulo-n, euler-phi-function, dihedral-group, elementary-abelian-group, order-of-symmetric-group, recognizing-dihedral-group, integers-modulo-n, number-groups, external-direct-product, order-of-an-element, normal-subgroup, inverse-function]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 External Semidirect Products (subsec-external-sdps), Definition 'External Semidirect Products' (def-sdp-external), source/main.ptx:9120–9134"
    checked: original
    note: "홀로모프는 이 정의에서 둘째 군을 Aut(N), 준동형을 항등함수로 둔 것이다."
  - ref: judson-abstract-algebra
    loc: "11.5절 Additional Exercises: Automorphisms, 연습문제 6 (p.140)"
    checked: original
    note: "출처는 S₃ 의 자기동형군과 내부자기동형군을 구하게 하고 D₄ 에 대해서도 같은 것을 묻는다. D₄ 의 자기동형군은 (5)에서 n = 4 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. $\operatorname{Aut}(G)$는 [[automorphism-group-of-a-group|군의 자기동형군]], 반직곱은 [[semidirect-product|반직곱]]의 것이다. $\operatorname{Aut}(G)$의 항등함수 $i_{\operatorname{Aut}(G)}$는 $\operatorname{Aut}(G)$에서 $\operatorname{Aut}(G)$로의 준동형이다. 이것으로 정한 반직곱
$$
\begin{gathered}
\operatorname{Hol}(G) = G \rtimes_{\alpha} \operatorname{Aut}(G), \\
\alpha = i_{\operatorname{Aut}(G)}
\end{gathered}
$$
를 $G$의 **홀로모프**(holomorph)라 한다. 곧 $\operatorname{Hol}(G)$의 원소는 $g \in G$와 $\varphi \in \operatorname{Aut}(G)$의 순서쌍 $(g, \varphi)$이고, 곱은 $(g, \varphi)(g', \varphi') = (g\,\varphi(g'),\ \varphi \circ \varphi')$이다.

대칭군 $S_G$와 왼쪽 곱 $L_g(x) = gx$, 그 전체의 부분군 $\lambda(G) = \{L_g : g \in G\}$는 [[cayley-theorem|케일리 정리]]의 것이고, $N_{S_G}(\lambda(G))$는 [[centralizer-and-normalizer|정규화 부분군]]이다. 다음이 성립한다.

1. ($G$ 위의 작용) $(g, \varphi) \cdot x = g\,\varphi(x)$는 $\operatorname{Hol}(G)$의 집합 $G$ 위의 [[group-action|작용]]이고, [[orbit-of-an-action|궤도]]는 $G$ 하나이다. 이 작용이 정하는 준동형 $\theta : \operatorname{Hol}(G) \to S_G$, $\theta(g, \varphi) = L_g \circ \varphi$는 단사이다. $e$의 [[stabilizer-and-fixed-points|안정자]]는 $\{e\} \times \operatorname{Aut}(G)$이다.
2. (정규화 부분군) $\theta$의 상은 $N_{S_G}(\lambda(G))$이고, $\theta(G \times \{i_G\}) = \lambda(G)$이다. 따라서 $\operatorname{Hol}(G) \cong N_{S_G}(\lambda(G))$이다.
3. (반직곱에서 홀로모프로) $N$, $H$가 군이고 $\alpha : H \to \operatorname{Aut}(N)$이 [[group-homomorphism|준동형]]이면, 각 $(n, h)$에 $(n, \alpha(h))$를 대응시키는 함수 $N \rtimes_\alpha H \to \operatorname{Hol}(N)$은 준동형이고 그 핵은 $\{e_N\} \times \operatorname{Ker} \alpha$이다. 따라서 $\alpha$가 단사이면 $N \rtimes_\alpha H$는 $\operatorname{Hol}(N)$의 부분군과 동형이다.
4. (순환군과 원소가 $4$개인 군) $n$이 자연수이고 $U(n)$과 $\varphi(n)$이 [[group-of-units-modulo-n|법 n의 단원군]]과 [[euler-phi-function|오일러 피 함수]]의 것이라 하자.
   - (i) $G = \mathbb{Z}_n$이면 $\theta$의 상은, $P \in U(n)$과 $K \in \mathbb{Z}_n$에 대하여 각 $x \in \mathbb{Z}_n$에 $Px + K$를 대응시키는 함수 전체의 집합이다. 이 함수들은 쌍 $(K, P)$가 다르면 서로 다르고, $|\operatorname{Hol}(\mathbb{Z}_n)| = n\,\varphi(n)$이다.
   - (ii) $n \ge 3$이면 [[dihedral-group|이면체군]] $D_n$은 (i)의 집합에 포함되고, $n$이 $3$, $4$, $6$ 가운데 하나이면 그 집합과 같다. 따라서 이때 $\operatorname{Hol}(\mathbb{Z}_n) \cong D_n$이다. 특히 $\operatorname{Hol}(\mathbb{Z}_3) \cong S_3$이다.
   - (iii) $\operatorname{Hol}(\mathbb{Z}_2 \times \mathbb{Z}_2) \cong S_4$이다.
5. (이면체군의 자기동형) $n \ge 3$이고 $r$, $s$가 이면체군의 것이라 하자. $K = [k] \in \mathbb{Z}_n$과 $P = [u] \in U(n)$에 대하여, 모든 정수 $a$에서
   $$
   \begin{aligned}
   \omega_{K,P}(r^a) &= r^{ua}, \\
   \omega_{K,P}(r^a s) &= r^{ua + k}s
   \end{aligned}
   $$
   인 함수 $\omega_{K,P} : D_n \to D_n$이 정확히 하나 있고 $D_n$의 자기동형이다. $D_n$의 자기동형은 모두 이 꼴이고, 쌍 $(K, P)$는 하나로 정해진다. $\lambda_P$가 $x$를 $Px$로 보내는 $\mathbb{Z}_n$의 자기동형일 때, $(K, \lambda_P)$에 $\omega_{K,P}$를 대응시키는 함수는 동형사상 $\operatorname{Hol}(\mathbb{Z}_n) \to \operatorname{Aut}(D_n)$이다. 따라서 $|\operatorname{Aut}(D_n)| = n\,\varphi(n)$이고, $n$이 $3$, $4$, $6$ 가운데 하나이면 $\operatorname{Aut}(D_n) \cong D_n$이다.
:::

:::english
Let $G$ be a group with identity $e$. The identity function $i_{\operatorname{Aut}(G)}$ is a homomorphism from $\operatorname{Aut}(G)$ to itself. The semidirect product $\operatorname{Hol}(G) = G \rtimes_\alpha \operatorname{Aut}(G)$ with $\alpha = i_{\operatorname{Aut}(G)}$ is called the **holomorph** of $G$. Its elements are the pairs $(g, \varphi)$ with $g \in G$, $\varphi \in \operatorname{Aut}(G)$, and $(g, \varphi)(g', \varphi') = (g\,\varphi(g'), \varphi \circ \varphi')$.

Let $L_g(x) = gx$ and $\lambda(G) = \{L_g : g \in G\} \subseteq S_G$, and let $N_{S_G}(\lambda(G))$ be the normalizer. The following hold.

1. (Action on $G$) $(g, \varphi) \cdot x = g\,\varphi(x)$ is an action of $\operatorname{Hol}(G)$ on the set $G$, and $G$ is its only orbit. The homomorphism $\theta : \operatorname{Hol}(G) \to S_G$, $\theta(g, \varphi) = L_g \circ \varphi$, determined by this action is injective. The stabilizer of $e$ is $\{e\} \times \operatorname{Aut}(G)$.
2. (Normalizer) The image of $\theta$ is $N_{S_G}(\lambda(G))$, and $\theta(G \times \{i_G\}) = \lambda(G)$. Hence $\operatorname{Hol}(G) \cong N_{S_G}(\lambda(G))$.
3. (From semidirect products to the holomorph) If $N$, $H$ are groups and $\alpha : H \to \operatorname{Aut}(N)$ is a homomorphism, then sending $(n, h)$ to $(n, \alpha(h))$ is a homomorphism $N \rtimes_\alpha H \to \operatorname{Hol}(N)$ with kernel $\{e_N\} \times \operatorname{Ker} \alpha$. Hence if $\alpha$ is injective, $N \rtimes_\alpha H$ is isomorphic to a subgroup of $\operatorname{Hol}(N)$.
4. (Cyclic groups and the group $\mathbb{Z}_2 \times \mathbb{Z}_2$) Let $n$ be a positive integer.
   - (i) If $G = \mathbb{Z}_n$, the image of $\theta$ is the set of all functions sending $x \in \mathbb{Z}_n$ to $Px + K$ with $P \in U(n)$, $K \in \mathbb{Z}_n$. Different pairs $(K, P)$ give different functions, and $|\operatorname{Hol}(\mathbb{Z}_n)| = n\,\varphi(n)$.
   - (ii) If $n \ge 3$, the dihedral group $D_n$ is contained in the set in (i), and it equals that set if $n$ is one of $3$, $4$, $6$. Hence $\operatorname{Hol}(\mathbb{Z}_n) \cong D_n$ for these $n$. In particular $\operatorname{Hol}(\mathbb{Z}_3) \cong S_3$.
   - (iii) $\operatorname{Hol}(\mathbb{Z}_2 \times \mathbb{Z}_2) \cong S_4$.
5. (Automorphisms of dihedral groups) Let $n \ge 3$ and let $r$, $s$ be as in the dihedral group. For $K = [k] \in \mathbb{Z}_n$ and $P = [u] \in U(n)$ there is exactly one function $\omega_{K,P} : D_n \to D_n$ with $\omega_{K,P}(r^a) = r^{ua}$ and $\omega_{K,P}(r^a s) = r^{ua+k}s$ for all integers $a$, and it is an automorphism of $D_n$. Every automorphism of $D_n$ has this form for exactly one pair $(K, P)$. With $\lambda_P$ the automorphism $x$ to $Px$ of $\mathbb{Z}_n$, sending $(K, \lambda_P)$ to $\omega_{K,P}$ is an isomorphism $\operatorname{Hol}(\mathbb{Z}_n) \to \operatorname{Aut}(D_n)$. Hence $|\operatorname{Aut}(D_n)| = n\,\varphi(n)$, and $\operatorname{Aut}(D_n) \cong D_n$ if $n$ is one of $3$, $4$, $6$.
:::

## 직관

실수에서 $x$를 $ax + b$로 보내는 함수는 "늘이기" $a$와 "옮기기" $b$로 이루어집니다. 홀로모프는 이 생각을 아무 군에나 옮긴 것입니다. 옮기기는 왼쪽 곱 $L_g$이고, 늘이기는 군의 구조를 지키는 $\varphi \in \operatorname{Aut}(G)$입니다. 둘을 차례로 하면 $x$가 $g\,\varphi(x)$로 갑니다. 두 번 거듭하면
$$
\begin{aligned}
&g\,\varphi(g'\,\varphi'(x)) \\
&\qquad = g\,\varphi(g')\,(\varphi \circ \varphi')(x)
\end{aligned}
$$
이므로 늘이기끼리는 합성되고, 뒤에 하는 늘이기가 앞의 옮기기를 바꾸어 놓습니다. 이것이 반직곱의 곱입니다.

(2)는 홀로모프를 다른 쪽에서 봅니다. $G$의 치환 가운데 옮기기 전체를 옮기기 전체로 켤레하는 것만 모으면 정확히 이런 함수들이 됩니다. $e$를 고정하는 것만 남기면 자기동형이 된다는 것이 증명의 요점입니다.

(3)은 $\operatorname{Hol}(N)$이 $N$으로 만드는 반직곱을 재는 자의 구실을 한다고 말합니다. $\alpha$가 단사이면 반직곱이 통째로 $\operatorname{Hol}(N)$ 안에 들어 있고, 단사가 아니면 $\operatorname{Ker} \alpha$만큼을 잃어버립니다.

## 증명

:::idea
(1)과 (3)은 반직곱에서 나가는 준동형의 판정으로 얻는다. (2)에서는 정규화 부분군의 원소 $\sigma$에 $L_{\sigma(e)}^{-1}$을 합성하여 $e$를 고정하게 만든 뒤, 그것이 $G$의 곱을 지키는지 본다. (5)에서는 회전과 반사가 위수로 구별된다는 것을 쓴다.
:::

:::hint
$\varphi \in \operatorname{Aut}(G)$이면 $S_G$에서 $\varphi \circ L_g \circ \varphi^{-1} = L_{\varphi(g)}$입니다.
:::

:::hint
(2)에서 $\tau(e) = e$이고 $\tau \circ L_x \circ \tau^{-1} = L_y$이면, $e$에서의 값을 견주어 $y = \tau(x)$를 얻습니다.
:::

:::hint
(5)에서 $n \ge 3$이므로 위수가 $n$인 원소는 반사가 아닙니다. 자기동형이 $r$과 $s$를 어디로 보낼 수 있는지 먼저 정하십시오.
:::

:::proof
**(1)** 케일리 정리의 (1)의 단사 준동형 $\lambda : G \to S_G$, $\lambda(g) = L_g$와 포함 함수 $\operatorname{Aut}(G) \to S_G$를 생각한다. $\varphi \in \operatorname{Aut}(G)$와 $g, x \in G$에서
$$
\begin{aligned}
(\varphi \circ L_g \circ \varphi^{-1})(x) &= \varphi(g\,\varphi^{-1}(x)) \\
&= \varphi(g)\,x
\end{aligned}
$$
이므로 $\varphi \circ L_g \circ \varphi^{-1} = L_{\varphi(g)}$이다. 이것은 반직곱의 (7)의 (i)의 조건이므로 $\theta(g, \varphi) = L_g \circ \varphi$는 준동형이다. $L_g \in \operatorname{Aut}(G)$이면 $g = L_g(e) = e$이므로 두 상의 교집합의 원소는 $i_G$뿐이고, 그 (ii)에 의해 $\theta$는 단사이다. [[group-action|군의 작용]]의 (3)에 의해 $\theta(g, \varphi)(x) = g\,\varphi(x)$는 작용이고 $\theta$는 그 작용이 정하는 준동형이다. $(g, i_G) \cdot e = g$이므로 $e$의 궤도는 $G$이다. $(g, \varphi) \cdot e = g\,\varphi(e) = g$이므로 $e$의 안정자는 $g = e$인 원소 전체이다.

**(2)** $\theta(g, i_G) = L_g$이므로 $\theta(G \times \{i_G\}) = \lambda(G)$이다. $G \times \{i_G\}$는 $\operatorname{Hol}(G)$의 정규부분군이므로 $\theta$의 상의 원소 $\sigma$는 $\sigma\lambda(G)\sigma^{-1} = \lambda(G)$를 만족한다. 곧 상은 $N_{S_G}(\lambda(G))$에 포함된다.

거꾸로 $\sigma \in N_{S_G}(\lambda(G))$라 하자. $g = \sigma(e)$, $\tau = L_g^{-1} \circ \sigma$로 두면 $\tau \in N_{S_G}(\lambda(G))$이고 $\tau(e) = g^{-1}g = e$이다. $x \in G$이면 $\tau \circ L_x \circ \tau^{-1} = L_y$인 $y \in G$가 있다. $\tau^{-1}(e) = e$이므로 $e$에서의 값은 $\tau(x) = y$이다. 따라서 $\tau \circ L_x = L_{\tau(x)} \circ \tau$이고, 모든 $z \in G$에서 $\tau(xz) = \tau(x)\tau(z)$이다. $\tau$는 전단사인 준동형이므로 $\tau \in \operatorname{Aut}(G)$이고 $\sigma = L_g \circ \tau = \theta(g, \tau)$이다.

**(3)** $\operatorname{Hol}(N)$의 $\iota_1 : N \to \operatorname{Hol}(N)$과 $\iota_2 \circ \alpha : H \to \operatorname{Hol}(N)$은 준동형이다. 반직곱의 (3)을 $\operatorname{Hol}(N)$에 쓰면 $\iota_2(\alpha(h))\,\iota_1(n)\,\iota_2(\alpha(h))^{-1} = \iota_1(\alpha(h)(n))$이므로, 반직곱의 (7)의 (i)에 의해 $(n, h)$를 $\iota_1(n)\iota_2(\alpha(h)) = (n, \alpha(h))$로 보내는 함수는 준동형이다. $(n, \alpha(h))$가 항등원인 것은 정확히 $n = e_N$이고 $h \in \operatorname{Ker} \alpha$일 때이다. $\alpha$가 단사이면 이 준동형은 단사이므로 그 상과 동형이다.

**(4)** *(i).* [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (1)에 의해 $\operatorname{Aut}(\mathbb{Z}_n) = \{\lambda_P : P \in U(n)\}$이고 $P$가 다르면 $\lambda_P$도 다르다. $\theta(K, \lambda_P)$는 $x$를 $K + Px$로 보낸다. $\theta$는 단사이므로 쌍이 다르면 함수도 다르고, 원소의 개수는 $|\mathbb{Z}_n| \cdot |U(n)| = n\,\varphi(n)$이다.

*(ii).* 이면체군의 정의에 의해 $D_n$의 원소는 $x$를 $x + K$나 $-x + K$로 보내는 함수이다. $[1], [-1] \in U(n)$이므로 이들은 (i)의 집합에 속한다. $|D_n| = 2n$이고 $\varphi(3) = \varphi(4) = \varphi(6) = 2$이므로 $n$이 $3$, $4$, $6$이면 두 유한집합의 원소의 개수가 같고 두 집합은 같다. $D_3 \cong S_3$은 [[recognizing-dihedral-group|이면체군의 판정]]의 (5)이다.

*(iii).* $V = \mathbb{Z}_2 \times \mathbb{Z}_2$는 원소가 $4$개이고 모든 원소의 두 배가 항등원인 아벨군이므로, [[elementary-abelian-group|기본 아벨군]]의 (6)에 의해 $|\operatorname{Aut}(V)| = |S_3| = 6$이다. 따라서 $|\operatorname{Hol}(V)| = 24$이고, 단사인 $\theta : \operatorname{Hol}(V) \to S_V$에서 $|S_V| = 4! = 24$이므로 $\theta$는 동형사상이다. $S_V \cong S_4$이다(케일리 정리의 (3)).

**(5)** *$\omega_{K,P}$는 자기동형이다.* $r^a$과 $r^as$는 $a$의 법 $n$에 대한 동치류로 정해지고, $a$를 법 $n$으로 바꾸어도, $u$와 $k$를 법 $n$으로 바꾸어도 $r^{ua}$과 $r^{ua+k}s$는 그대로이다. 따라서 $\omega = \omega_{K,P}$는 정의되고 하나뿐이다. 이면체군의 (3)의 곱의 규칙에서
$$
\begin{aligned}
\omega(r^a)\,\omega(r^b) &= r^{u(a+b)}, \\
\omega(r^a)\,\omega(r^bs) &= r^{u(a+b)+k}s, \\
\omega(r^as)\,\omega(r^b) &= r^{u(a-b)+k}s, \\
\omega(r^as)\,\omega(r^bs) &= r^{u(a-b)}
\end{aligned}
$$
이고, 이 넷은 차례로 $r^{a+b}$, $r^{a+b}s$, $r^{a-b}s$, $r^{a-b}$에서의 $\omega$의 값이다. 곧 $\omega$는 준동형이다. $\omega(r^as)$는 반사이므로 항등원이 아니고, $\omega(r^a) = e$이면 $n \mid ua$이고 $\gcd(u, n) = 1$이므로 $n \mid a$이고 $r^a = e$이다. 따라서 $\omega$는 단사이고, $D_n$이 유한집합이므로 전단사이다.

*모든 자기동형.* $\omega \in \operatorname{Aut}(D_n)$이라 하자. $\operatorname{ord}(\omega(r)) = n \ge 3$이고 반사의 위수는 $2$이므로 $\omega(r) = r^u$인 정수 $u$가 있다. 그 위수가 $n$이므로 이면체군의 (5)에 의해 $\gcd(u, n) = 1$이다. $\omega(s)$가 회전이면 $\omega$의 상이 모두 회전이 되어 전사가 아니다. 따라서 $\omega(s) = r^ks$인 정수 $k$가 있고, $\omega(r^a) = r^{ua}$, $\omega(r^as) = r^{ua}r^ks = r^{ua+k}s$이므로 $\omega = \omega_{[k],[u]}$이다. $r^u$과 $r^ks$가 $[u]$와 $[k]$를 정하므로 쌍은 하나뿐이다.

*동형사상.* $K' = [k']$, $P' = [u']$이면
$$
\begin{aligned}
&\omega_{K,P}(\omega_{K',P'}(r^as)) \\
&\qquad = r^{uu'a + uk' + k}s
\end{aligned}
$$
이고 $\omega_{K,P}(\omega_{K',P'}(r^a)) = r^{uu'a}$이므로 $\omega_{K,P} \circ \omega_{K',P'} = \omega_{K + PK',\,PP'}$이다. $\operatorname{Hol}(\mathbb{Z}_n)$에서 $(K, \lambda_P)(K', \lambda_{P'}) = (K + PK', \lambda_{PP'})$이므로 문제의 함수는 준동형이고, 앞의 두 문단에 의해 전단사이다. 개수와 마지막 동형은 (4)의 (i)과 (ii)에서 나온다.
:::

## 예시와 반례

:::example[원소가 하나이거나 둘인 군의 홀로모프]
$G = \{e\}$이면 $\operatorname{Aut}(G) = \{i_G\}$이고 $\operatorname{Hol}(G)$의 원소는 하나입니다. $G = \mathbb{Z}_2$이면 $\varphi(2) = 1$이므로 $\operatorname{Aut}(G)$의 원소는 하나이고 $\operatorname{Hol}(\mathbb{Z}_2) \cong \mathbb{Z}_2$입니다. (4)의 (i)의 함수는 $x$와 $x + [1]$ 둘입니다.
:::

:::example[ℤ₅의 홀로모프]
$\varphi(5) = 4$이므로 $\operatorname{Hol}(\mathbb{Z}_5)$의 원소는 $20$개이고, $x$를 $Px + K$로 보내는 함수들의 군과 동형입니다. $D_5$는 $P = [1], [-1]$인 $10$개로 이루어진 부분군입니다. $x$를 $[2]x$로 보내는 함수는 $D_5$에 속하지 않습니다. (5)에 의해 $\operatorname{Aut}(D_5)$도 원소가 $20$개이고, 이 수는 $|D_5| = 10$보다 큽니다.
:::

:::counterexample[왼쪽 곱을 정규화하지 않는 치환]
$G = \mathbb{Z}_4$에서 $[0]$과 $[1]$만 맞바꾸는 치환 $\sigma$를 봅니다. $t$가 $x$를 $x + [1]$로 보내는 함수이면 $\sigma t \sigma^{-1}$은 $[0]$을 $\sigma([2]) = [2]$로, $[1]$을 $\sigma([1]) = [0]$으로 보냅니다. $\lambda(\mathbb{Z}_4)$의 원소는 모든 $x$를 같은 양만큼 옮기는데, 이 함수는 $[0]$을 $[2]$만큼, $[1]$을 $[3]$만큼 옮깁니다. 따라서 $\sigma$는 정규화 부분군에 속하지 않습니다. 실제로 $|S_{\mathbb{Z}_4}| = 24$이고 $|\operatorname{Hol}(\mathbb{Z}_4)| = 8$입니다.
:::

## 확인 질문

:::check[$G$가 아벨군이 아니면, $x$를 $xg$로 보내는 오른쪽 곱도 $\theta$의 상에 속하는가?]
속합니다. $xg = g\,(g^{-1}xg)$이므로 $x$를 $xg$로 보내는 함수는 $L_g \circ c_{g^{-1}} = \theta(g, c_{g^{-1}})$입니다. $c_{g^{-1}}$은 내부자기동형입니다.
:::

:::check[$\alpha$가 자명한 준동형일 때 (3)의 준동형의 상은 무엇인가?]
$\alpha(h) = i_N$이므로 $(n, h)$는 $(n, i_N)$으로 가고 상은 $N \times \{i_N\} \cong N$입니다. 핵은 $\{e_N\} \times H$ 전체입니다. 직곱 $N \times H$에서 $H$의 성분은 홀로모프에 아무 흔적도 남기지 않습니다.
:::
